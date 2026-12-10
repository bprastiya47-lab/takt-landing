import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  createLaptopDesktopTexture,
  createPhoneCamTexture,
  createPhonePlayerTexture,
} from '../lib/deviceTextures';
import { scrollState } from '../lib/lenis';
import { prefersReducedMotion } from '../lib/gsap';

export interface Hardware3DStageProps {
  device: 'phone' | 'laptop';
  screenVariant: 'player' | 'desktop' | 'cam';
  fallbackNote: string;
}

/**
 * Counter-clockwise centered rounded rectangle 2D shape (+Z normal)
 */
function createRoundedRectShape(w: number, h: number, r: number): THREE.Shape {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const cr = Math.min(Math.max(r, 0.002), hw - 0.002, hh - 0.002);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + cr, -hh);
  shape.lineTo(hw - cr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + cr);
  shape.lineTo(hw, hh - cr);
  shape.quadraticCurveTo(hw, hh, hw - cr, hh);
  shape.lineTo(-hw + cr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - cr);
  shape.lineTo(-hw, -hh + cr);
  shape.quadraticCurveTo(-hw, -hh, -hw + cr, -hh);
  return shape;
}

/**
 * Mathematically guaranteed valid beveled rounded slab (always positive extrude depth)
 */
function createRoundedSlabGeometry(
  width: number,
  height: number,
  totalDepth: number,
  cornerRadius: number,
  bevelSize = 0.018,
  bevelThickness = 0.018,
): THREE.ExtrudeGeometry {
  const safeBevelZ = Math.min(bevelThickness, totalDepth * 0.35);
  const safeBevelXY = Math.min(bevelSize, width * 0.2, height * 0.2);
  const innerW = Math.max(0.01, width - safeBevelXY * 2);
  const innerH = Math.max(0.01, height - safeBevelXY * 2);
  const innerR = Math.max(0.004, cornerRadius - safeBevelXY);
  const extrudeDepth = Math.max(0.004, totalDepth - safeBevelZ * 2);

  const shape = createRoundedRectShape(innerW, innerH, innerR);
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: safeBevelXY,
    bevelThickness: safeBevelZ,
    curveSegments: 18,
  });
  geom.center();
  geom.computeVertexNormals();
  return geom;
}

/**
 * Rounded-corner flat OLED screen geometry with exact 0..1 normalized UVs
 */
function createRoundedScreenGeometry(
  width: number,
  height: number,
  cornerRadius: number,
): THREE.ShapeGeometry {
  const shape = createRoundedRectShape(width, height, cornerRadius);
  const geom = new THREE.ShapeGeometry(shape, 18);
  const pos = geom.attributes.position;
  const uv = geom.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, (x + width * 0.5) / width, (y + height * 0.5) / height);
  }
  uv.needsUpdate = true;
  return geom;
}

/**
 * Procedural soft radial studio contact shadow texture (zero external assets)
 */
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size * 0.5,
      size * 0.5,
      size * 0.05,
      size * 0.5,
      size * 0.5,
      size * 0.48,
    );
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
    grad.addColorStop(0.45, 'rgba(0, 0, 0, 0.34)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds composite 10+ part 3D Titanium Phone (ReFourX Mobile & ReFourX Cam)
 */
function buildTitaniumPhone(
  playerTex: THREE.CanvasTexture,
  disposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] },
) {
  const root = new THREE.Group();
  const W = 1.66;
  const H = 3.46;
  const D = 0.17;

  const titaniumFrameMat = new THREE.MeshPhysicalMaterial({
    color: '#3A3B42',
    metalness: 0.92,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    envMapIntensity: 1.65,
  });

  const frostedBackMat = new THREE.MeshPhysicalMaterial({
    color: '#1C1D22',
    metalness: 0.52,
    roughness: 0.46,
    clearcoat: 0.25,
    clearcoatRoughness: 0.35,
    envMapIntensity: 1.2,
  });

  const frontGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#060608',
    metalness: 0.1,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.35,
  });

  const screenMat = new THREE.MeshBasicMaterial({
    map: playerTex,
    toneMapped: false,
  });

  const plateauMat = new THREE.MeshPhysicalMaterial({
    color: '#23242A',
    metalness: 0.78,
    roughness: 0.26,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.5,
  });

  const lensRingMat = new THREE.MeshPhysicalMaterial({
    color: '#52535E',
    metalness: 0.96,
    roughness: 0.15,
    clearcoat: 1.0,
    envMapIntensity: 1.8,
  });

  const lensGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#0A0B10',
    metalness: 0.2,
    roughness: 0.04,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.6,
  });

  const buttonMat = new THREE.MeshPhysicalMaterial({
    color: '#464750',
    metalness: 0.94,
    roughness: 0.18,
    clearcoat: 0.9,
    envMapIntensity: 1.6,
  });

  const accentDotMat = new THREE.MeshBasicMaterial({ color: '#C4F135' });

  disposables.materials.push(
    titaniumFrameMat,
    frostedBackMat,
    frontGlassMat,
    screenMat,
    plateauMat,
    lensRingMat,
    lensGlassMat,
    buttonMat,
    accentDotMat,
  );

  // 1. Primary Titanium Frame Chassis
  const frameGeom = createRoundedSlabGeometry(W, H, D, 0.25, 0.022, 0.022);
  disposables.geometries.push(frameGeom);
  const frameMesh = new THREE.Mesh(frameGeom, titaniumFrameMat);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  root.add(frameMesh);

  // 2. Front Black Ceramic Bezel Plane
  const bezelGeom = createRoundedScreenGeometry(W - 0.055, H - 0.055, 0.22);
  disposables.geometries.push(bezelGeom);
  const bezelMesh = new THREE.Mesh(bezelGeom, frontGlassMat);
  bezelMesh.position.set(0, 0, D * 0.5 + 0.002);
  root.add(bezelMesh);

  // 3. Self-Lit OLED Screen with authentic rounded corners
  const screenGeom = createRoundedScreenGeometry(W - 0.125, H - 0.13, 0.185);
  disposables.geometries.push(screenGeom);
  const screenMesh = new THREE.Mesh(screenGeom, screenMat);
  screenMesh.position.set(0, 0, D * 0.5 + 0.006);
  root.add(screenMesh);

  // 4. Dynamic Island Pill
  const islandGeom = createRoundedScreenGeometry(0.42, 0.105, 0.052);
  disposables.geometries.push(islandGeom);
  const islandMesh = new THREE.Mesh(islandGeom, frontGlassMat);
  islandMesh.position.set(0, H * 0.5 - 0.19, D * 0.5 + 0.009);
  root.add(islandMesh);

  // 5. Matte Frosted Titanium Rear Glass Plate
  const backGeom = createRoundedScreenGeometry(W - 0.075, H - 0.075, 0.21);
  disposables.geometries.push(backGeom);
  const backMesh = new THREE.Mesh(backGeom, frostedBackMat);
  backMesh.position.set(0, 0, -D * 0.5 - 0.002);
  backMesh.rotation.y = Math.PI;
  root.add(backMesh);

  // 6. Rear Triple-Camera Plateau
  const plateauGeom = createRoundedSlabGeometry(0.74, 0.78, 0.048, 0.15, 0.01, 0.01);
  disposables.geometries.push(plateauGeom);
  const plateauMesh = new THREE.Mesh(plateauGeom, plateauMat);
  plateauMesh.position.set(0.32, H * 0.5 - 0.55, -D * 0.5 - 0.022);
  root.add(plateauMesh);

  // 7. Three Pro Sapphire Camera Lenses + Flash/LiDAR
  const ringGeom = new THREE.CylinderGeometry(0.14, 0.15, 0.055, 28);
  const glassGeom = new THREE.CylinderGeometry(0.108, 0.108, 0.014, 24);
  const sensorGeom = new THREE.CylinderGeometry(0.05, 0.05, 0.02, 18);
  disposables.geometries.push(ringGeom, glassGeom, sensorGeom);

  const lensCoords: [number, number][] = [
    [0.49, H * 0.5 - 0.37],
    [0.49, H * 0.5 - 0.73],
    [0.16, H * 0.5 - 0.55],
  ];
  lensCoords.forEach(([lx, ly]) => {
    const lensGroup = new THREE.Group();
    lensGroup.position.set(lx, ly, -D * 0.5 - 0.054);
    lensGroup.rotation.x = Math.PI * 0.5;
    const ring = new THREE.Mesh(ringGeom, lensRingMat);
    const glass = new THREE.Mesh(glassGeom, lensGlassMat);
    glass.position.y = -0.026;
    lensGroup.add(ring, glass);
    root.add(lensGroup);
  });

  // LiDAR & TrueTone Flash
  const lidarMesh = new THREE.Mesh(sensorGeom, lensGlassMat);
  lidarMesh.position.set(0.16, H * 0.5 - 0.76, -D * 0.5 - 0.046);
  lidarMesh.rotation.x = Math.PI * 0.5;
  root.add(lidarMesh);

  // 8. Physical Side Buttons (Power + Action + Vol Up/Down)
  const powerGeom = createRoundedSlabGeometry(0.034, 0.42, 0.052, 0.012, 0.005, 0.005);
  const actionGeom = createRoundedSlabGeometry(0.034, 0.17, 0.052, 0.012, 0.005, 0.005);
  const volGeom = createRoundedSlabGeometry(0.034, 0.28, 0.052, 0.012, 0.005, 0.005);
  disposables.geometries.push(powerGeom, actionGeom, volGeom);

  const powerBtn = new THREE.Mesh(powerGeom, buttonMat);
  powerBtn.position.set(W * 0.5 + 0.008, 0.26, 0);
  const actionBtn = new THREE.Mesh(actionGeom, buttonMat);
  actionBtn.position.set(-W * 0.5 - 0.008, 0.68, 0);
  const volUpBtn = new THREE.Mesh(volGeom, buttonMat);
  volUpBtn.position.set(-W * 0.5 - 0.008, 0.32, 0);
  const volDownBtn = new THREE.Mesh(volGeom, buttonMat);
  volDownBtn.position.set(-W * 0.5 - 0.008, -0.04, 0);
  root.add(powerBtn, actionBtn, volUpBtn, volDownBtn);

  // Subtle machined ReFourX badge on rear glass
  const emblemGeom = new THREE.PlaneGeometry(0.18, 0.18);
  disposables.geometries.push(emblemGeom);
  const emblemMesh = new THREE.Mesh(emblemGeom, lensRingMat);
  emblemMesh.position.set(0, 0.08, -D * 0.5 - 0.006);
  emblemMesh.rotation.y = Math.PI;
  root.add(emblemMesh);

  return { root, screenMat };
}

/**
 * Builds composite 12+ part 3D Unibody Aluminum Laptop (ReFourX Desktop v12.1)
 * Hinged screen at crisp 105° opening angle
 */
function buildAluminumLaptop(
  desktopTex: THREE.CanvasTexture,
  disposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] },
) {
  const root = new THREE.Group();
  const baseW = 3.72;
  const baseD = 2.46;
  const baseH = 0.115;
  const lidH = 2.36;
  const lidD = 0.058;

  const aluminumMat = new THREE.MeshPhysicalMaterial({
    color: '#3C3D45',
    metalness: 0.9,
    roughness: 0.23,
    clearcoat: 0.85,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.6,
  });

  const keyboardWellMat = new THREE.MeshStandardMaterial({
    color: '#111115',
    metalness: 0.28,
    roughness: 0.72,
  });

  const keycapMat = new THREE.MeshStandardMaterial({
    color: '#18181D',
    metalness: 0.22,
    roughness: 0.65,
  });

  const trackpadMat = new THREE.MeshPhysicalMaterial({
    color: '#2A2B32',
    metalness: 0.45,
    roughness: 0.14,
    clearcoat: 0.92,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.4,
  });

  const hingeMat = new THREE.MeshStandardMaterial({
    color: '#151519',
    metalness: 0.85,
    roughness: 0.32,
  });

  const bezelGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#060608',
    metalness: 0.12,
    roughness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.35,
  });

  const screenMat = new THREE.MeshBasicMaterial({
    map: desktopTex,
    toneMapped: false,
  });

  const footMat = new THREE.MeshStandardMaterial({
    color: '#0A0A0D',
    metalness: 0.05,
    roughness: 0.9,
  });

  const speakerMat = new THREE.MeshStandardMaterial({
    color: '#1A1A20',
    metalness: 0.35,
    roughness: 0.82,
  });

  disposables.materials.push(
    aluminumMat,
    keyboardWellMat,
    keycapMat,
    trackpadMat,
    hingeMat,
    bezelGlassMat,
    screenMat,
    footMat,
    speakerMat,
  );

  // 1. Unibody Aluminum Base Chassis (built in XY then rotated flat into XZ)
  const baseGeom = createRoundedSlabGeometry(baseW, baseD, baseH, 0.14, 0.015, 0.015);
  baseGeom.rotateX(Math.PI * 0.5);
  disposables.geometries.push(baseGeom);
  const baseMesh = new THREE.Mesh(baseGeom, aluminumMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  root.add(baseMesh);

  // 2. Front Thumb Opening Notch
  const notchGeom = new THREE.BoxGeometry(0.58, 0.04, 0.055);
  disposables.geometries.push(notchGeom);
  const notchMesh = new THREE.Mesh(notchGeom, hingeMat);
  notchMesh.position.set(0, 0.022, baseD * 0.5 - 0.02);
  root.add(notchMesh);

  // 3. Recessed Keyboard Deck Well
  const wellGeom = new THREE.BoxGeometry(3.02, 0.016, 1.06);
  disposables.geometries.push(wellGeom);
  const wellMesh = new THREE.Mesh(wellGeom, keyboardWellMat);
  wellMesh.position.set(0, baseH * 0.5 - 0.002, -0.32);
  root.add(wellMesh);

  // 4. Instanced Keycap Grid (56 precision matte keys)
  const keyItems: { x: number; z: number; sx: number; sz: number }[] = [];
  const rows = [
    { count: 13, z: -0.69, sz: 0.105 },
    { count: 13, z: -0.51, sz: 0.135 },
    { count: 13, z: -0.33, sz: 0.135 },
    { count: 12, z: -0.15, sz: 0.135 },
  ];
  rows.forEach((row) => {
    const span = 2.88;
    const step = span / row.count;
    const keyW = step - 0.032;
    for (let i = 0; i < row.count; i++) {
      keyItems.push({ x: -span * 0.5 + step * (i + 0.5), z: row.z, sx: keyW, sz: row.sz });
    }
  });
  keyItems.push({ x: -1.24, z: 0.04, sx: 0.34, sz: 0.14 });
  keyItems.push({ x: -0.84, z: 0.04, sx: 0.34, sz: 0.14 });
  keyItems.push({ x: 0.0, z: 0.04, sx: 1.24, sz: 0.14 });
  keyItems.push({ x: 0.84, z: 0.04, sx: 0.34, sz: 0.14 });
  keyItems.push({ x: 1.24, z: 0.04, sx: 0.34, sz: 0.14 });

  const keyGeom = new THREE.BoxGeometry(1, 1, 1);
  disposables.geometries.push(keyGeom);
  const keyMesh = new THREE.InstancedMesh(keyGeom, keycapMat, keyItems.length);
  const dummy = new THREE.Object3D();
  keyItems.forEach((k, idx) => {
    dummy.position.set(k.x, baseH * 0.5 + 0.012, k.z);
    dummy.scale.set(k.sx, 0.022, k.sz);
    dummy.updateMatrix();
    keyMesh.setMatrixAt(idx, dummy.matrix);
  });
  keyMesh.instanceMatrix.needsUpdate = true;
  keyMesh.computeBoundingSphere();
  root.add(keyMesh);

  // 5. Precision Glass Trackpad
  const padGeom = createRoundedScreenGeometry(1.18, 0.72, 0.045);
  padGeom.rotateX(-Math.PI * 0.5);
  disposables.geometries.push(padGeom);
  const padMesh = new THREE.Mesh(padGeom, trackpadMat);
  padMesh.position.set(0, baseH * 0.5 + 0.002, 0.68);
  root.add(padMesh);

  // 6. Flanking Micro-Perforated Speaker Grilles
  const grilleGeom = new THREE.PlaneGeometry(0.17, 1.02);
  grilleGeom.rotateX(-Math.PI * 0.5);
  disposables.geometries.push(grilleGeom);
  [-1.65, 1.65].forEach((sx) => {
    const grille = new THREE.Mesh(grilleGeom, speakerMat);
    grille.position.set(sx, baseH * 0.5 + 0.002, -0.3);
    root.add(grille);
  });

  // 7. Bottom Rubberized Feet
  const footGeom = new THREE.CylinderGeometry(0.09, 0.09, 0.022, 16);
  disposables.geometries.push(footGeom);
  [
    [-1.48, -0.92],
    [1.48, -0.92],
    [-1.48, 0.92],
    [1.48, 0.92],
  ].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(footGeom, footMat);
    foot.position.set(fx, -baseH * 0.5 - 0.01, fz);
    root.add(foot);
  });

  // 8. Cylindrical Anodized Hinge Barrel
  const hingeGeom = new THREE.CylinderGeometry(0.042, 0.042, 2.54, 20);
  hingeGeom.rotateZ(Math.PI * 0.5);
  disposables.geometries.push(hingeGeom);
  const hingeMesh = new THREE.Mesh(hingeGeom, hingeMat);
  hingeMesh.position.set(0, baseH * 0.5 + 0.018, -baseD * 0.5 + 0.14);
  root.add(hingeMesh);

  // 9. Hinged Display Assembly (105° open angle => -15° tilt back from vertical)
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, baseH * 0.5 + 0.022, -baseD * 0.5 + 0.14);
  lidGroup.rotation.x = -Math.PI * (15 / 180);

  // Outer Aluminum Lid Shell
  const lidGeom = createRoundedSlabGeometry(baseW, lidH, lidD, 0.12, 0.01, 0.01);
  disposables.geometries.push(lidGeom);
  const lidMesh = new THREE.Mesh(lidGeom, aluminumMat);
  lidMesh.position.set(0, lidH * 0.5, 0);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  lidGroup.add(lidMesh);

  // Front Black Glass Bezel
  const lidBezelGeom = createRoundedScreenGeometry(baseW - 0.06, lidH - 0.06, 0.095);
  disposables.geometries.push(lidBezelGeom);
  const lidBezelMesh = new THREE.Mesh(lidBezelGeom, bezelGlassMat);
  lidBezelMesh.position.set(0, lidH * 0.5, lidD * 0.5 + 0.002);
  lidGroup.add(lidBezelMesh);

  // Crisp 2x DPR OLED Desktop Screen
  const lidScreenGeom = createRoundedScreenGeometry(baseW - 0.18, lidH - 0.22, 0.045);
  disposables.geometries.push(lidScreenGeom);
  const lidScreenMesh = new THREE.Mesh(lidScreenGeom, screenMat);
  lidScreenMesh.position.set(0, lidH * 0.5 + 0.02, lidD * 0.5 + 0.006);
  lidGroup.add(lidScreenMesh);

  // Camera Dot at Top Center Bezel
  const camDotGeom = new THREE.CircleGeometry(0.018, 16);
  disposables.geometries.push(camDotGeom);
  const camDotMesh = new THREE.Mesh(camDotGeom, trackpadMat);
  camDotMesh.position.set(0, lidH - 0.06, lidD * 0.5 + 0.008);
  lidGroup.add(camDotMesh);

  root.add(lidGroup);
  return { root };
}

/**
 * Fallback 2D Luxury Hardware Preview if WebGL is unavailable
 */
function StaticHardwareFallback({
  device,
  fallbackNote,
}: {
  device: 'phone' | 'laptop';
  fallbackNote: string;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-6">
      {device === 'phone' ? (
        <div className="flex h-[320px] w-[164px] flex-col justify-between rounded-[30px] border border-[#F4F7F4]/15 bg-[#121713] p-3.5 shadow-2xl">
          <div className="mx-auto h-3 w-12 rounded-full bg-[#0B0F0C]" />
          <div className="space-y-2.5">
            <div className="aspect-square w-full rounded-2xl border border-[#F4F7F4]/10 bg-[#18201A]" />
            <div className="h-2.5 w-3/4 rounded bg-[#F4F7F4]/80" />
            <div className="h-2 w-1/2 rounded bg-[#F4F7F4]/25" />
          </div>
          <div className="flex items-center justify-center gap-3 pb-1">
            <span className="h-7 w-7 rounded-full bg-[#C4F135]" />
          </div>
        </div>
      ) : (
        <div className="flex w-full max-w-[360px] flex-col items-center">
          <div className="aspect-[16/10] w-full rounded-t-2xl border border-[#F4F7F4]/15 bg-[#121713] p-4 shadow-2xl">
            <div className="grid h-full grid-cols-12 gap-3">
              <div className="col-span-3 rounded-lg bg-[#F4F7F4]/[0.04]" />
              <div className="col-span-6 rounded-lg bg-[#F4F7F4]/[0.06]" />
              <div className="col-span-3 rounded-lg bg-[#C4F135]/[0.12]" />
            </div>
          </div>
          <div className="h-3 w-[108%] rounded-b-xl border-t border-[#F4F7F4]/20 bg-[#232A25]" />
        </div>
      )}
      <p className="mt-4 text-xs text-[#8E9890]">{fallbackNote}</p>
    </div>
  );
}

export function Hardware3DStage({
  device,
  screenVariant,
  fallbackNote,
}: Hardware3DStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  // Store reactive slide props in refs so the persistent WebGLRenderer never tears down on slide switch
  const activeDeviceRef = useRef(device);
  const activeScreenRef = useRef(screenVariant);
  const phoneScreenMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const texturesRef = useRef<{
    player: THREE.CanvasTexture;
    cam: THREE.CanvasTexture;
  } | null>(null);

  useEffect(() => {
    activeDeviceRef.current = device;
    activeScreenRef.current = screenVariant;
    if (phoneScreenMatRef.current && texturesRef.current) {
      const nextMap =
        screenVariant === 'cam' ? texturesRef.current.cam : texturesRef.current.player;
      if (phoneScreenMatRef.current.map !== nextMap) {
        phoneScreenMatRef.current.map = nextMap;
        phoneScreenMatRef.current.needsUpdate = true;
      }
    }
  }, [device, screenVariant]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      const probeCanvas = document.createElement('canvas');
      const probeGl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
      if (!probeGl) {
        setWebglFailed(true);
        return;
      }
      const ext = probeGl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probeGl.RENDERER;
      const gpuName = String(probeGl.getParameter(param) ?? '');
      probeGl.getExtension('WEBGL_lose_context')?.loseContext();
      const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpuName);

      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;

      const initW = Math.max(container.clientWidth, 320);
      const initH = Math.max(container.clientHeight, 320);
      renderer.setSize(initW, initH, false);
      renderer.domElement.style.width = '100%';
      renderer.domElement.style.height = '100%';
      renderer.domElement.style.display = 'block';
      renderer.domElement.style.cursor = 'grab';
      renderer.domElement.style.touchAction = 'pan-y';
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // Scene & procedural Studio RoomEnvironment IBL
      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envRT = pmrem.fromScene(roomEnv, 0.04);
      scene.environment = envRT.texture;
      pmrem.dispose();

      // Camera with portrait-safe distance framing
      const getIdealCameraPos = (isLaptop: boolean, aspect: number) => {
        const portraitBoost = aspect < 1 ? Math.min(1.42, 1.05 / Math.max(aspect, 0.55)) : 1;
        return new THREE.Vector3(
          isLaptop ? 0.32 : 0,
          isLaptop ? 1.05 : 0.08,
          (isLaptop ? 5.95 : 5.15) * portraitBoost,
        );
      };

      const camera = new THREE.PerspectiveCamera(35, initW / initH, 0.1, 50);
      const initialIsLaptop = activeDeviceRef.current === 'laptop';
      const initialCamPos = getIdealCameraPos(initialIsLaptop, initW / initH);
      camera.position.copy(initialCamPos);

      // OrbitControls: Drag-to-rotate with silky damping, ZERO scroll-zoom hijacking
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableZoom = false;
      controls.enablePan = false;
      controls.enableDamping = !isSoftwareGl;
      controls.dampingFactor = 0.065;
      controls.rotateSpeed = 0.65;
      controls.minPolarAngle = Math.PI * 0.25;
      controls.maxPolarAngle = Math.PI * 0.72;

      let cameraTransitionTarget: THREE.Vector3 | null = null;
      let lastDevice = activeDeviceRef.current;

      const onControlStart = () => {
        cameraTransitionTarget = null;
        if (renderer) renderer.domElement.style.cursor = 'grabbing';
      };
      const onControlEnd = () => {
        if (renderer) renderer.domElement.style.cursor = 'grab';
      };
      controls.addEventListener('start', onControlStart);
      controls.addEventListener('end', onControlEnd);

      // Studio 3-Point Lighting Rig (Warm Key + Cool Hemisphere Fill + Crisp Rim)
      const hemi = new THREE.HemisphereLight('#DCE6F5', '#15151A', 0.8);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight('#FFF5E8', 2.4);
      keyLight.position.set(4.8, 6.4, 5.4);
      scene.add(keyLight);

      const fillLight = new THREE.DirectionalLight('#C8D8F0', 1.1);
      fillLight.position.set(-5.2, 2.8, 3.2);
      scene.add(fillLight);

      const rimLight = new THREE.DirectionalLight('#FFFFFF', 1.65);
      rimLight.position.set(0.2, 4.0, -5.6);
      scene.add(rimLight);

      // Procedural 2x DPR OLED Textures
      const maxAniso = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
      const playerTex = createPhonePlayerTexture(maxAniso);
      const camTex = createPhoneCamTexture(maxAniso);
      const desktopTex = createLaptopDesktopTexture(maxAniso);
      const shadowTex = createContactShadowTexture();
      texturesRef.current = { player: playerTex, cam: camTex };

      const disposables: { geometries: THREE.BufferGeometry[]; materials: THREE.Material[] } = {
        geometries: [],
        materials: [],
      };

      // Build both 3D hardware models once inside the persistent scene
      const phoneBuild = buildTitaniumPhone(
        activeScreenRef.current === 'cam' ? camTex : playerTex,
        disposables,
      );
      phoneScreenMatRef.current = phoneBuild.screenMat;
      phoneBuild.root.scale.setScalar(initialIsLaptop ? 0.001 : 1.05);
      phoneBuild.root.visible = !initialIsLaptop;
      scene.add(phoneBuild.root);

      const laptopBuild = buildAluminumLaptop(desktopTex, disposables);
      laptopBuild.root.position.set(0, -0.45, 0);
      laptopBuild.root.scale.setScalar(initialIsLaptop ? 0.94 : 0.001);
      laptopBuild.root.visible = initialIsLaptop;
      scene.add(laptopBuild.root);

      // Soft procedural grounding contact shadow plane
      const shadowGeom = new THREE.PlaneGeometry(5.8, 3.8);
      shadowGeom.rotateX(-Math.PI * 0.5);
      const shadowMat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      });
      disposables.geometries.push(shadowGeom);
      disposables.materials.push(shadowMat);
      const shadowPlane = new THREE.Mesh(shadowGeom, shadowMat);
      shadowPlane.position.set(0, initialIsLaptop ? -1.16 : -2.02, 0);
      scene.add(shadowPlane);

      // Context loss safety
      const onContextLost = (e: Event) => {
        e.preventDefault();
        setWebglFailed(true);
      };
      renderer.domElement.addEventListener('webglcontextlost', onContextLost, false);

      // Responsive ResizeObserver
      const resizeObserver = new ResizeObserver((entries) => {
        if (!renderer) return;
        const rect = entries[0]?.contentRect;
        if (!rect || rect.width < 10 || rect.height < 10) return;
        camera.aspect = rect.width / rect.height;
        camera.updateProjectionMatrix();
        renderer.setSize(rect.width, rect.height, false);
        cameraTransitionTarget = getIdealCameraPos(
          activeDeviceRef.current === 'laptop',
          camera.aspect,
        );
      });
      resizeObserver.observe(container);

      // Smooth 60fps animation loop with slide morph & scroll response
      let rafId = 0;
      let timeoutId = 0;
      let disposed = false;
      const clock = new THREE.Clock();
      let phoneScale = initialIsLaptop ? 0 : 1.05;
      let laptopScale = initialIsLaptop ? 0.94 : 0;

      // Render first frame synchronously so user sees 3D hardware immediately
      renderer.render(scene, camera);

      const renderFrame = () => {
        if (disposed || !renderer) return;
        const dt = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.elapsedTime;
        const reduced = prefersReducedMotion();
        const isLaptop = activeDeviceRef.current === 'laptop';
        const scrollRatio = Math.min(Math.max(scrollState.scrollY / 900, 0), 1);

        // Trigger smooth camera re-frame whenever user switches Phone <-> Laptop
        if (activeDeviceRef.current !== lastDevice) {
          lastDevice = activeDeviceRef.current;
          cameraTransitionTarget = getIdealCameraPos(isLaptop, camera.aspect);
        }

        if (cameraTransitionTarget) {
          camera.position.x = THREE.MathUtils.damp(
            camera.position.x,
            cameraTransitionTarget.x,
            5.5,
            dt,
          );
          camera.position.y = THREE.MathUtils.damp(
            camera.position.y,
            cameraTransitionTarget.y,
            5.5,
            dt,
          );
          camera.position.z = THREE.MathUtils.damp(
            camera.position.z,
            cameraTransitionTarget.z,
            5.5,
            dt,
          );
          if (camera.position.distanceTo(cameraTransitionTarget) < 0.02) {
            cameraTransitionTarget = null;
          }
        }

        // Smooth scale transition between Phone and Laptop
        phoneScale = THREE.MathUtils.damp(phoneScale, isLaptop ? 0 : 1.05, 7, dt);
        laptopScale = THREE.MathUtils.damp(laptopScale, isLaptop ? 0.94 : 0, 7, dt);

        phoneBuild.root.visible = phoneScale > 0.01;
        laptopBuild.root.visible = laptopScale > 0.01;
        phoneBuild.root.scale.setScalar(Math.max(phoneScale, 0.001));
        laptopBuild.root.scale.setScalar(Math.max(laptopScale, 0.001));

        // Gentle studio float & scroll-coupled presentation tilt
        const phoneTargetY = reduced ? 0.02 : Math.sin(elapsed * 0.85) * 0.055;
        const phoneTargetRotY = reduced ? -0.24 : -0.24 + Math.sin(elapsed * 0.42) * 0.22;
        const phoneTargetRotX = reduced
          ? 0.04
          : 0.04 + Math.cos(elapsed * 0.35) * 0.04 - scrollRatio * 0.14;

        phoneBuild.root.position.y = THREE.MathUtils.damp(
          phoneBuild.root.position.y,
          phoneTargetY,
          4,
          dt,
        );
        phoneBuild.root.rotation.y = THREE.MathUtils.damp(
          phoneBuild.root.rotation.y,
          phoneTargetRotY,
          4,
          dt,
        );
        phoneBuild.root.rotation.x = THREE.MathUtils.damp(
          phoneBuild.root.rotation.x,
          phoneTargetRotX,
          4,
          dt,
        );

        const laptopTargetY = reduced ? -0.45 : -0.45 + Math.sin(elapsed * 0.75) * 0.038;
        const laptopTargetRotY = reduced ? -0.26 : -0.26 + Math.sin(elapsed * 0.38) * 0.18;
        const laptopTargetRotX = reduced
          ? 0.12
          : 0.12 + Math.cos(elapsed * 0.32) * 0.03 - scrollRatio * 0.1;

        laptopBuild.root.position.y = THREE.MathUtils.damp(
          laptopBuild.root.position.y,
          laptopTargetY,
          4,
          dt,
        );
        laptopBuild.root.rotation.y = THREE.MathUtils.damp(
          laptopBuild.root.rotation.y,
          laptopTargetRotY,
          4,
          dt,
        );
        laptopBuild.root.rotation.x = THREE.MathUtils.damp(
          laptopBuild.root.rotation.x,
          laptopTargetRotX,
          4,
          dt,
        );

        // Adapt contact shadow position & scale smoothly
        shadowPlane.position.y = THREE.MathUtils.damp(
          shadowPlane.position.y,
          isLaptop ? -1.16 : -2.02,
          6,
          dt,
        );
        const targetShadowScale = isLaptop ? 1.15 : 0.62;
        shadowPlane.scale.setScalar(
          THREE.MathUtils.damp(shadowPlane.scale.x, targetShadowScale, 6, dt),
        );

        controls.update();
        renderer.render(scene, camera);

        if (isSoftwareGl) {
          timeoutId = window.setTimeout(() => {
            rafId = window.requestAnimationFrame(renderFrame);
          }, 50);
        } else {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      rafId = window.requestAnimationFrame(renderFrame);

      return () => {
        disposed = true;
        window.cancelAnimationFrame(rafId);
        window.clearTimeout(timeoutId);
        resizeObserver.disconnect();
        controls.removeEventListener('start', onControlStart);
        controls.removeEventListener('end', onControlEnd);
        controls.dispose();
        renderer?.domElement.removeEventListener('webglcontextlost', onContextLost);

        phoneScreenMatRef.current = null;
        texturesRef.current = null;

        playerTex.dispose();
        camTex.dispose();
        desktopTex.dispose();
        shadowTex.dispose();
        envRT.dispose();
        disposables.geometries.forEach((g) => g.dispose());
        disposables.materials.forEach((m) => m.dispose());

        renderer?.dispose();
        if (renderer?.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglFailed(true);
      renderer?.dispose();
    }
  }, []);

  if (webglFailed) {
    return <StaticHardwareFallback device={device} fallbackNote={fallbackNote} />;
  }

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full touch-pan-y select-none"
      aria-label={device === 'laptop' ? 'Interactive 3D ReFourX Desktop Laptop' : 'Interactive 3D ReFourX Mobile Phone'}
    />
  );
}
