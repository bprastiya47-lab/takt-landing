import * as THREE from 'three';

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawKlyxMiniMark(ctx: CanvasRenderingContext2D, x: number, y: number, scale = 1) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // 4 sharp K-equalizer columns in #B8F21D
  ctx.fillStyle = '#B8F21D';
  ctx.fillRect(0, 0, 3.5, 22);
  ctx.fillRect(5.5, 7.5, 3.5, 7);
  ctx.fillRect(11, 3.5, 3.5, 5.5);
  ctx.fillRect(11, 13, 3.5, 5.5);
  ctx.fillRect(16.5, 0, 3.5, 5);
  ctx.fillRect(16.5, 17, 3.5, 5);

  // Word K L Y
  ctx.fillStyle = '#F5F5F7';
  ctx.font = '800 21px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText('KLY', 26, 0);

  // Two-tone X
  ctx.lineWidth = 3;
  ctx.lineCap = 'square';
  ctx.strokeStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.moveTo(72, 3);
  ctx.lineTo(86, 19);
  ctx.stroke();

  ctx.strokeStyle = '#B8F21D';
  ctx.beginPath();
  ctx.moveTo(86, 3);
  ctx.lineTo(72, 19);
  ctx.stroke();

  ctx.restore();
}

/**
 * 2x DPR OLED Texture: KLYX Mobile v7.0 Player Interface
 */
export function createPhonePlayerTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const width = 720;
  const height = 1560;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Pitch OLED black canvas
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, width, height);

    // Subtle atmospheric top vignette
    const bgGrad = ctx.createRadialGradient(width * 0.5, 420, 40, width * 0.5, 480, 620);
    bgGrad.addColorStop(0, 'rgba(255, 255, 255, 0.055)');
    bgGrad.addColorStop(1, 'rgba(5, 5, 7, 0)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Status bar
    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 24px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText('9:41', 54, 68);

    // Battery & signal indicators (clean monochrome)
    ctx.strokeStyle = 'rgba(245, 245, 247, 0.75)';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, width - 98, 50, 44, 22, 6);
    ctx.stroke();
    ctx.fillStyle = '#F5F5F7';
    drawRoundedRect(ctx, width - 93, 55, 32, 12, 3);
    ctx.fill();

    // Header KLYX Mark
    drawKlyxMiniMark(ctx, 54, 134, 1.15);

    ctx.fillStyle = '#86868B';
    ctx.font = '500 20px "DM Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('v7.0', width - 54, 152);
    ctx.textAlign = 'left';

    // Editorial Monochrome Architectural Album Artwork
    const artX = 56;
    const artY = 212;
    const artSize = width - 112;
    ctx.save();
    drawRoundedRect(ctx, artX, artY, artSize, artSize, 36);
    ctx.clip();

    const artGrad = ctx.createLinearGradient(artX, artY, artX + artSize, artY + artSize);
    artGrad.addColorStop(0, '#1D1D22');
    artGrad.addColorStop(0.5, '#0F0F13');
    artGrad.addColorStop(1, '#26262C');
    ctx.fillStyle = artGrad;
    ctx.fillRect(artX, artY, artSize, artSize);

    // Sculpted acoustic vinyl rings inside album art
    for (let i = 1; i <= 7; i++) {
      ctx.beginPath();
      ctx.arc(artX + artSize * 0.5, artY + artSize * 0.5, 42 * i, 0, Math.PI * 2);
      ctx.strokeStyle =
        i === 4 ? 'rgba(184, 242, 29, 0.32)' : `rgba(245, 245, 247, ${0.14 - i * 0.015})`;
      ctx.lineWidth = i === 4 ? 2.5 : 1.5;
      ctx.stroke();
    }

    // Center precision spindle ring
    ctx.beginPath();
    ctx.arc(artX + artSize * 0.5, artY + artSize * 0.5, 56, 0, Math.PI * 2);
    ctx.fillStyle = '#09090B';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Fine editorial label inside album cover
    ctx.fillStyle = 'rgba(245,245,247,0.82)';
    ctx.font = '600 18px "DM Mono", monospace';
    ctx.fillText('MASTER SERIES', artX + 36, artY + artSize - 42);
    ctx.restore();

    // Subtle hairline border around artwork
    drawRoundedRect(ctx, artX, artY, artSize, artSize, 36);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Track Metadata
    ctx.fillStyle = '#F5F5F7';
    ctx.font = '700 40px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText('Nocturne in Titanium', 56, 892);

    ctx.fillStyle = '#86868B';
    ctx.font = '500 26px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText('KLYX Acoustic Ensemble', 56, 936);

    // Live 10-Band Equalizer Strip
    const eqY = 1040;
    const eqHeights = [34, 52, 74, 46, 86, 68, 92, 58, 42, 64, 78, 50, 38, 60, 44, 30];
    const barW = 14;
    const gap = (artSize - eqHeights.length * barW) / (eqHeights.length - 1);
    eqHeights.forEach((h, i) => {
      const bx = 56 + i * (barW + gap);
      const isAccent = i === 4 || i === 6;
      ctx.fillStyle = isAccent ? '#B8F21D' : 'rgba(245, 245, 247, 0.24)';
      drawRoundedRect(ctx, bx, eqY - h, barW, h, 4);
      ctx.fill();
    });

    // Scrubber Bar
    const scrubY = 1106;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    drawRoundedRect(ctx, 56, scrubY, artSize, 8, 4);
    ctx.fill();

    ctx.fillStyle = '#F5F5F7';
    drawRoundedRect(ctx, 56, scrubY, artSize * 0.44, 8, 4);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(56 + artSize * 0.44, scrubY + 4, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#F5F5F7';
    ctx.fill();

    // Timestamps
    ctx.fillStyle = '#86868B';
    ctx.font = '500 20px "DM Mono", monospace';
    ctx.fillText('1:48', 56, scrubY + 40);
    ctx.textAlign = 'right';
    ctx.fillText('4:06', width - 56, scrubY + 40);
    ctx.textAlign = 'left';

    // Transport Controls (Previous / Crisp Ivory Play-Pause / Next)
    const ctrlY = 1244;
    const cx = width * 0.5;

    // Center white play/pause button
    ctx.beginPath();
    ctx.arc(cx, ctrlY, 54, 0, Math.PI * 2);
    ctx.fillStyle = '#F5F5F7';
    ctx.fill();

    ctx.fillStyle = '#050507';
    drawRoundedRect(ctx, cx - 16, ctrlY - 20, 11, 40, 3);
    ctx.fill();
    drawRoundedRect(ctx, cx + 5, ctrlY - 20, 11, 40, 3);
    ctx.fill();

    // Prev icon
    ctx.fillStyle = '#F5F5F7';
    ctx.beginPath();
    ctx.moveTo(cx - 120, ctrlY - 18);
    ctx.lineTo(cx - 120, ctrlY + 18);
    ctx.lineTo(cx - 150, ctrlY);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(cx - 158, ctrlY - 18, 6, 36);

    // Next icon
    ctx.beginPath();
    ctx.moveTo(cx + 120, ctrlY - 18);
    ctx.lineTo(cx + 120, ctrlY + 18);
    ctx.lineTo(cx + 150, ctrlY);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(cx + 152, ctrlY - 18, 6, 36);

    // Bottom Dock Card (DSP + Boost info)
    drawRoundedRect(ctx, 56, 1366, artSize, 108, 28);
    ctx.fillStyle = '#121215';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('DSP 10-Band · Studio Flat', 88, 1412);
    ctx.fillStyle = '#86868B';
    ctx.font = '500 19px "DM Mono", monospace';
    ctx.fillText('VOLUME BOOST 140% · OFFLINE DECK', 88, 1446);

    // Home indicator pill
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    drawRoundedRect(ctx, width * 0.5 - 110, height - 30, 220, 9, 5);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * 2x DPR OLED Texture: KLYX Cam 12-Filter + KLYX Studio Mobile Interface
 */
export function createPhoneCamTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const width = 720;
  const height = 1560;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#050507';
    ctx.fillRect(0, 0, width, height);

    // Status bar
    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('9:41', 54, 68);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#86868B';
    ctx.font = '500 20px "DM Mono", monospace';
    ctx.fillText('KLYX CAM', width - 54, 68);
    ctx.textAlign = 'left';

    // Camera Viewfinder Viewport
    const vfX = 36;
    const vfY = 124;
    const vfW = width - 72;
    const vfH = 870;

    ctx.save();
    drawRoundedRect(ctx, vfX, vfY, vfW, vfH, 34);
    ctx.clip();

    // Moody studio dark photography gradient inside viewfinder
    const vfGrad = ctx.createLinearGradient(vfX, vfY, vfX + vfW, vfY + vfH);
    vfGrad.addColorStop(0, '#1B1C20');
    vfGrad.addColorStop(0.45, '#111114');
    vfGrad.addColorStop(1, '#1F2024');
    ctx.fillStyle = vfGrad;
    ctx.fillRect(vfX, vfY, vfW, vfH);

    // Subtle studio rim silhouette circle
    const rimGrad = ctx.createRadialGradient(
      vfX + vfW * 0.5,
      vfY + vfH * 0.44,
      20,
      vfX + vfW * 0.5,
      vfY + vfH * 0.44,
      280,
    );
    rimGrad.addColorStop(0, 'rgba(245, 245, 247, 0.14)');
    rimGrad.addColorStop(0.65, 'rgba(245, 245, 247, 0.03)');
    rimGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(vfX, vfY, vfW, vfH);

    // Rule-of-thirds precision grid
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(vfX + vfW / 3, vfY);
    ctx.lineTo(vfX + vfW / 3, vfY + vfH);
    ctx.moveTo(vfX + (vfW * 2) / 3, vfY);
    ctx.lineTo(vfX + (vfW * 2) / 3, vfY + vfH);
    ctx.moveTo(vfX, vfY + vfH / 3);
    ctx.lineTo(vfX + vfW, vfY + vfH / 3);
    ctx.moveTo(vfX, vfY + (vfH * 2) / 3);
    ctx.lineTo(vfX + vfW, vfY + (vfH * 2) / 3);
    ctx.stroke();

    // Center focus reticle
    const rx = vfX + vfW * 0.5;
    const ry = vfY + vfH * 0.45;
    ctx.strokeStyle = 'rgba(245, 245, 247, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(rx - 52, ry - 52, 104, 104);

    // Viewfinder HUD text
    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 20px "DM Mono", monospace';
    ctx.fillText('F04 · MONO 400', vfX + 28, vfY + 46);
    ctx.fillStyle = '#86868B';
    ctx.fillText('ISO 400  1/125  f/1.8', vfX + 28, vfY + vfH - 28);
    ctx.restore();

    drawRoundedRect(ctx, vfX, vfY, vfW, vfH, 34);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 12-Filter Film Strip
    const filters = ['RAW', 'OBSIDIAN', 'MONO 400', 'VELVET', 'NOIR'];
    const stripY = 1034;
    filters.forEach((name, idx) => {
      const fx = 42 + idx * 130;
      const active = idx === 2;
      drawRoundedRect(ctx, fx, stripY, 114, 96, 18);
      ctx.fillStyle = active ? '#1D1E22' : '#101013';
      ctx.fill();
      ctx.strokeStyle = active ? '#F5F5F7' : 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = active ? 2.5 : 1.5;
      ctx.stroke();

      ctx.fillStyle = active ? '#F5F5F7' : '#86868B';
      ctx.font = '600 16px "DM Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(name, fx + 57, stripY + 56);
    });
    ctx.textAlign = 'left';

    // Shutter Row
    const shY = 1236;
    const cx = width * 0.5;
    ctx.beginPath();
    ctx.arc(cx, shY, 54, 0, Math.PI * 2);
    ctx.strokeStyle = '#F5F5F7';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, shY, 43, 0, Math.PI * 2);
    ctx.fillStyle = '#F5F5F7';
    ctx.fill();

    // KLYX Studio Bottom Strip
    drawRoundedRect(ctx, 42, 1344, width - 84, 128, 28);
    ctx.fillStyle = '#121215';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Subtle single #B8F21D status dot
    ctx.beginPath();
    ctx.arc(76, 1392, 6, 0, Math.PI * 2);
    ctx.fillStyle = '#B8F21D';
    ctx.fill();

    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('KLYX Studio Active', 96, 1400);

    ctx.fillStyle = '#86868B';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('12 CALIBRATED FILTERS · 400% BOOST', 76, 1438);

    // Home bar
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    drawRoundedRect(ctx, width * 0.5 - 110, height - 30, 220, 9, 5);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * 2x DPR OLED Texture: KLYX Desktop v7.0 Widescreen Application Interface
 */
export function createLaptopDesktopTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const width = 1920;
  const height = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep pitch-black desktop window
    ctx.fillStyle = '#060608';
    ctx.fillRect(0, 0, width, height);

    // Top Window Bar
    ctx.fillStyle = '#0B0B0D';
    ctx.fillRect(0, 0, width, 68);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 68);
    ctx.lineTo(width, 68);
    ctx.stroke();

    drawKlyxMiniMark(ctx, 36, 22, 1.05);

    ctx.fillStyle = '#86868B';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('DESKTOP v7.0  ·  GUEST MODE ACTIVE', 200, 41);

    // Window controls (right, minimalist monochrome)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.36)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width - 130, 35);
    ctx.lineTo(width - 114, 35);
    ctx.stroke();
    ctx.strokeRect(width - 92, 27, 15, 15);
    ctx.beginPath();
    ctx.moveTo(width - 54, 27);
    ctx.lineTo(width - 40, 41);
    ctx.moveTo(width - 40, 27);
    ctx.lineTo(width - 54, 41);
    ctx.stroke();

    // Left Navigation Rail
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, 68, 320, height - 208);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.beginPath();
    ctx.moveTo(320, 68);
    ctx.lineTo(320, height - 140);
    ctx.stroke();

    const navItems = ['Listen Now', 'Search Multi-Source', 'Offline Deck', 'KLYX Studio', 'Playlists'];
    navItems.forEach((label, i) => {
      const y = 122 + i * 64;
      if (i === 0) {
        drawRoundedRect(ctx, 24, y - 34, 272, 50, 12);
        ctx.fillStyle = '#18181C';
        ctx.fill();
      }
      ctx.fillStyle = i === 0 ? '#F5F5F7' : '#86868B';
      ctx.font = `${i === 0 ? '600' : '500'} 21px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(label, 48, y);
    });

    // Playlist shortcuts in sidebar
    ctx.fillStyle = '#52525B';
    ctx.font = '600 15px "DM Mono", monospace';
    ctx.fillText('MIGRATED FROM TAKT', 48, 494);

    const playlists = ['Late Night Studio', 'Acoustic Live Sessions', 'Lo-Fi Architecture', 'Offline Commute'];
    playlists.forEach((pl, i) => {
      ctx.fillStyle = '#A1A1AA';
      ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(pl, 48, 540 + i * 48);
    });

    // Center Main Panel: Now Playing Hero & Queue
    const mainX = 368;
    const mainW = 920;

    // Featured Cover Card
    drawRoundedRect(ctx, mainX, 112, mainW, 380, 28);
    const cardGrad = ctx.createLinearGradient(mainX, 112, mainX + mainW, 492);
    cardGrad.addColorStop(0, '#16161A');
    cardGrad.addColorStop(1, '#0C0C0F');
    ctx.fillStyle = cardGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Square Album Art on left of Hero card
    drawRoundedRect(ctx, mainX + 36, 148, 308, 308, 22);
    ctx.fillStyle = '#09090C';
    ctx.fill();
    for (let r = 1; r <= 5; r++) {
      ctx.beginPath();
      ctx.arc(mainX + 190, 302, r * 26, 0, Math.PI * 2);
      ctx.strokeStyle = r === 3 ? 'rgba(184, 242, 29, 0.4)' : 'rgba(245, 245, 247, 0.14)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Track Heading in Center Panel
    ctx.fillStyle = '#86868B';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('NOW PLAYING · LOSSLESS PRE-BUFFER', mainX + 384, 210);

    ctx.fillStyle = '#F5F5F7';
    ctx.font = '700 46px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Nocturne in Titanium', mainX + 384, 276);

    ctx.fillStyle = '#A1A1A6';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('KLYX Acoustic Ensemble · Master Edition', mainX + 384, 322);

    // Crisp Ivory Play pill
    drawRoundedRect(ctx, mainX + 384, 368, 170, 56, 28);
    ctx.fillStyle = '#F5F5F7';
    ctx.fill();
    ctx.fillStyle = '#000000';
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Playing', mainX + 432, 403);

    // Track Queue Rows below Hero Card
    const queue = [
      { idx: '01', title: 'Nocturne in Titanium', artist: 'KLYX Acoustic Ensemble', dur: '4:06', active: true },
      { idx: '02', title: 'Midnight Over Shibuya (Live)', artist: 'Haruto Sato Quartet', dur: '5:18', active: false },
      { idx: '03', title: 'Glass Pavilion', artist: 'Nadia Kusuma', dur: '3:42', active: false },
      { idx: '04', title: 'Analog Horizon (Remix)', artist: 'Studio Monochrome', dur: '4:51', active: false },
      { idx: '05', title: 'Quiet Frequency', artist: 'Vespera Trio', dur: '3:59', active: false },
    ];

    queue.forEach((track, i) => {
      const ry = 556 + i * 94;
      drawRoundedRect(ctx, mainX, ry, mainW, 78, 16);
      ctx.fillStyle = track.active ? '#141418' : 'rgba(255,255,255,0.02)';
      ctx.fill();
      if (track.active) {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.stroke();
      }

      ctx.fillStyle = track.active ? '#B8F21D' : '#86868B';
      ctx.font = '500 19px "DM Mono", monospace';
      ctx.fillText(track.idx, mainX + 28, ry + 46);

      ctx.fillStyle = '#F5F5F7';
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(track.title, mainX + 90, ry + 36);

      ctx.fillStyle = '#86868B';
      ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(track.artist, mainX + 90, ry + 62);

      ctx.fillStyle = '#86868B';
      ctx.font = '500 19px "DM Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(track.dur, mainX + mainW - 30, ry + 46);
      ctx.textAlign = 'left';
    });

    // Right Inspector: 10-Band DSP + 400% Volume Booster
    const inspX = 1332;
    const inspW = 544;
    drawRoundedRect(ctx, inspX, 112, inspW, 912, 28);
    ctx.fillStyle = '#0D0D10';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#F5F5F7';
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('KLYX Studio DSP', inspX + 36, 166);

    ctx.fillStyle = '#86868B';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('10-BAND PARAMETRIC EQUALIZER', inspX + 36, 200);

    // 10 Vertical Sliders
    const bands = ['32', '64', '125', '250', '500', '1K', '2K', '4K', '8K', '16K'];
    const levels = [0.68, 0.78, 0.62, 0.48, 0.54, 0.64, 0.72, 0.8, 0.7, 0.66];
    const sliderTop = 250;
    const sliderH = 340;
    bands.forEach((b, i) => {
      const sx = inspX + 46 + i * 49;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.1)';
      drawRoundedRect(ctx, sx, sliderTop, 8, sliderH, 4);
      ctx.fill();

      const fillH = sliderH * levels[i];
      ctx.fillStyle = i === 1 || i === 7 ? '#B8F21D' : '#F5F5F7';
      drawRoundedRect(ctx, sx, sliderTop + sliderH - fillH, 8, fillH, 4);
      ctx.fill();

      // Thumb
      ctx.beginPath();
      ctx.arc(sx + 4, sliderTop + sliderH - fillH, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#F5F5F7';
      ctx.fill();

      ctx.fillStyle = '#86868B';
      ctx.font = '500 14px "DM Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b, sx + 4, sliderTop + sliderH + 34);
    });
    ctx.textAlign = 'left';

    // Volume Booster 400% Module
    drawRoundedRect(ctx, inspX + 36, 684, inspW - 72, 296, 22);
    ctx.fillStyle = '#141418';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.stroke();

    ctx.fillStyle = '#86868B';
    ctx.font = '500 17px "DM Mono", monospace';
    ctx.fillText('VOLUME BOOSTER', inspX + 64, 734);

    ctx.fillStyle = '#F5F5F7';
    ctx.font = '700 62px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('240%', inspX + 64, 816);

    ctx.fillStyle = '#86868B';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Max headroom 400% · Soft limiter engaged', inspX + 64, 858);

    // Boost bar
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    drawRoundedRect(ctx, inspX + 64, 902, inspW - 128, 12, 6);
    ctx.fill();
    ctx.fillStyle = '#F5F5F7';
    drawRoundedRect(ctx, inspX + 64, 902, (inspW - 128) * 0.62, 12, 6);
    ctx.fill();

    // Bottom Full-Width Transport Deck
    ctx.fillStyle = '#0B0B0E';
    ctx.fillRect(0, height - 140, width, 140);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, height - 140);
    ctx.lineTo(width, height - 140);
    ctx.stroke();

    // Left track mini info
    ctx.fillStyle = '#F5F5F7';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Nocturne in Titanium', 44, height - 74);
    ctx.fillStyle = '#86868B';
    ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('KLYX Acoustic Ensemble', 44, height - 44);

    // Center transport & progress
    ctx.beginPath();
    ctx.arc(width * 0.5, height - 88, 28, 0, Math.PI * 2);
    ctx.fillStyle = '#F5F5F7';
    ctx.fill();
    ctx.fillStyle = '#000000';
    ctx.fillRect(width * 0.5 - 9, height - 99, 6, 22);
    ctx.fillRect(width * 0.5 + 3, height - 99, 6, 22);

    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    drawRoundedRect(ctx, width * 0.5 - 320, height - 38, 640, 6, 3);
    ctx.fill();
    ctx.fillStyle = '#F5F5F7';
    drawRoundedRect(ctx, width * 0.5 - 320, height - 38, 290, 6, 3);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}
