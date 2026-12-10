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

function drawRefourxX(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  bgColor = '#0B0F0C',
) {
  ctx.save();
  ctx.translate(x, y);
  const s = size / 40;
  ctx.scale(s, s);

  // White diagonal (\)
  ctx.fillStyle = '#F4F7F4';
  ctx.beginPath();
  ctx.moveTo(4.5, 4);
  ctx.lineTo(13.5, 4);
  ctx.lineTo(35.5, 36);
  ctx.lineTo(26.5, 36);
  ctx.closePath();
  ctx.fill();

  // Sharp Obsidian gap cutout
  ctx.fillStyle = bgColor;
  ctx.beginPath();
  ctx.moveTo(28.5, 4);
  ctx.lineTo(38.2, 4);
  ctx.lineTo(11.5, 36);
  ctx.lineTo(1.8, 36);
  ctx.closePath();
  ctx.fill();

  // Acid Lime diagonal (/)
  ctx.fillStyle = '#C4F135';
  ctx.beginPath();
  ctx.moveTo(26.5, 4);
  ctx.lineTo(35.5, 4);
  ctx.lineTo(13.5, 36);
  ctx.lineTo(4.5, 36);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function drawRefourxMiniMark(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale = 1,
  bgColor = '#0B0F0C',
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = '#F4F7F4';
  ctx.font = '800 24px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.textBaseline = 'top';
  ctx.fillText('ReFour', 0, 0);

  drawRefourxX(ctx, 84, 1, 23, bgColor);

  ctx.restore();
}

/**
 * 2x DPR OLED Texture: ReFourX Mobile v12.1 Player + Voice Assistant "X" + Audio Vibe Lab
 */
export function createPhonePlayerTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const width = 720;
  const height = 1560;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Matte Obsidian OLED canvas
    ctx.fillStyle = '#0B0F0C';
    ctx.fillRect(0, 0, width, height);

    // Subtle atmospheric lime-obsidian top vignette
    const bgGrad = ctx.createRadialGradient(width * 0.5, 380, 40, width * 0.5, 460, 620);
    bgGrad.addColorStop(0, 'rgba(196, 241, 53, 0.065)');
    bgGrad.addColorStop(1, 'rgba(11, 15, 12, 0)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Status bar
    ctx.fillStyle = '#F4F7F4';
    ctx.font = '600 24px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText('9:41', 54, 68);

    // Battery indicator
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.72)';
    ctx.lineWidth = 2.5;
    drawRoundedRect(ctx, width - 98, 50, 44, 22, 6);
    ctx.stroke();
    ctx.fillStyle = '#C4F135';
    drawRoundedRect(ctx, width - 93, 55, 32, 12, 3);
    ctx.fill();

    // Header ReFourX Mark + v12.1
    drawRefourxMiniMark(ctx, 54, 128, 1.15, '#0B0F0C');

    ctx.fillStyle = '#C4F135';
    ctx.font = '500 20px "DM Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('v12.1', width - 54, 150);
    ctx.textAlign = 'left';

    // Editorial Obsidian Architectural Album Artwork
    const artX = 56;
    const artY = 204;
    const artSize = width - 112;
    ctx.save();
    drawRoundedRect(ctx, artX, artY, artSize, artSize, 36);
    ctx.clip();

    const artGrad = ctx.createLinearGradient(artX, artY, artX + artSize, artY + artSize);
    artGrad.addColorStop(0, '#18201A');
    artGrad.addColorStop(0.5, '#0E130F');
    artGrad.addColorStop(1, '#1E2720');
    ctx.fillStyle = artGrad;
    ctx.fillRect(artX, artY, artSize, artSize);

    // Sculpted acoustic vinyl rings inside album art
    for (let i = 1; i <= 7; i++) {
      ctx.beginPath();
      ctx.arc(artX + artSize * 0.5, artY + artSize * 0.5, 40 * i, 0, Math.PI * 2);
      ctx.strokeStyle =
        i === 4 ? 'rgba(196, 241, 53, 0.44)' : `rgba(244, 247, 244, ${0.14 - i * 0.015})`;
      ctx.lineWidth = i === 4 ? 2.8 : 1.5;
      ctx.stroke();
    }

    // Center precision spindle ring with mini ReFourX X
    ctx.beginPath();
    ctx.arc(artX + artSize * 0.5, artY + artSize * 0.5, 62, 0, Math.PI * 2);
    ctx.fillStyle = '#0B0F0C';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.2)';
    ctx.lineWidth = 2;
    ctx.stroke();
    drawRefourxX(ctx, artX + artSize * 0.5 - 22, artY + artSize * 0.5 - 22, 44, '#0B0F0C');

    // Fine editorial label inside album cover
    ctx.fillStyle = 'rgba(244, 247, 244, 0.85)';
    ctx.font = '600 18px "DM Mono", monospace';
    ctx.fillText('ON-DEVICE MASTER', artX + 36, artY + artSize - 40);
    ctx.fillStyle = '#C4F135';
    ctx.textAlign = 'right';
    ctx.fillText('VIBE LAB', artX + artSize - 36, artY + artSize - 40);
    ctx.textAlign = 'left';
    ctx.restore();

    // Hairline border around artwork
    drawRoundedRect(ctx, artX, artY, artSize, artSize, 36);
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Track Metadata
    ctx.fillStyle = '#F4F7F4';
    ctx.font = '700 38px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText('Nocturne in Obsidian', 56, 876);

    ctx.fillStyle = '#8E9890';
    ctx.font = '500 24px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillText('ReFourX Acoustic Lab · Slowed + Reverb', 56, 918);

    // Asisten Suara "X" Compact On-Device Prompt Strip
    drawRoundedRect(ctx, 56, 954, artSize, 62, 18);
    ctx.fillStyle = '#121713';
    ctx.fill();
    ctx.strokeStyle = 'rgba(196, 241, 53, 0.28)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    drawRefourxX(ctx, 76, 971, 28, '#121713');
    ctx.fillStyle = '#F4F7F4';
    ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('"Hai X" · Siaga Layar Mati', 118, 992);
    ctx.fillStyle = '#C4F135';
    ctx.font = '500 17px "DM Mono", monospace';
    ctx.textAlign = 'right';
    ctx.fillText('ON-DEVICE', width - 76, 991);
    ctx.textAlign = 'left';

    // Scrubber Bar
    const scrubY = 1068;
    ctx.fillStyle = 'rgba(244, 247, 244, 0.14)';
    drawRoundedRect(ctx, 56, scrubY, artSize, 8, 4);
    ctx.fill();

    ctx.fillStyle = '#C4F135';
    drawRoundedRect(ctx, 56, scrubY, artSize * 0.46, 8, 4);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(56 + artSize * 0.46, scrubY + 4, 11, 0, Math.PI * 2);
    ctx.fillStyle = '#F4F7F4';
    ctx.fill();

    // Timestamps
    ctx.fillStyle = '#8E9890';
    ctx.font = '500 20px "DM Mono", monospace';
    ctx.fillText('1:54', 56, scrubY + 38);
    ctx.textAlign = 'right';
    ctx.fillText('4:12', width - 56, scrubY + 38);
    ctx.textAlign = 'left';

    // Transport Controls
    const ctrlY = 1206;
    const cx = width * 0.5;

    ctx.beginPath();
    ctx.arc(cx, ctrlY, 54, 0, Math.PI * 2);
    ctx.fillStyle = '#C4F135';
    ctx.fill();

    ctx.fillStyle = '#0B0F0C';
    drawRoundedRect(ctx, cx - 16, ctrlY - 20, 11, 40, 3);
    ctx.fill();
    drawRoundedRect(ctx, cx + 5, ctrlY - 20, 11, 40, 3);
    ctx.fill();

    // Prev icon
    ctx.fillStyle = '#F4F7F4';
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

    // Bottom Dock Card (Audio Vibe Lab + DSP 10-Band + Boost)
    drawRoundedRect(ctx, 56, 1324, artSize, 148, 28);
    ctx.fillStyle = '#141815';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#F4F7F4';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Audio Vibe Lab · A-B Loop', 88, 1372);
    ctx.fillStyle = '#8E9890';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('DSP 10-BAND · BOOST 400% · 0.88x', 88, 1406);

    // Mini 10-band spectrum inside dock
    const eqHeights = [18, 28, 36, 22, 40, 30, 42, 26, 20, 32];
    eqHeights.forEach((h, i) => {
      const bx = 88 + i * 54;
      ctx.fillStyle = i === 4 || i === 6 ? '#C4F135' : 'rgba(244, 247, 244, 0.25)';
      drawRoundedRect(ctx, bx, 1456 - h * 0.65, 22, h * 0.65, 3);
      ctx.fill();
    });

    // Home indicator
    ctx.fillStyle = 'rgba(244, 247, 244, 0.36)';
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
 * 2x DPR OLED Texture: ReFourX Cam 12-Filter + ReFourX Studio & Lyric Quote Card
 */
export function createPhoneCamTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const width = 720;
  const height = 1560;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#0B0F0C';
    ctx.fillRect(0, 0, width, height);

    // Status bar
    ctx.fillStyle = '#F4F7F4';
    ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('9:41', 54, 68);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#C4F135';
    ctx.font = '500 20px "DM Mono", monospace';
    ctx.fillText('REFOURX CAM', width - 54, 68);
    ctx.textAlign = 'left';

    // Camera Viewfinder Viewport
    const vfX = 36;
    const vfY = 120;
    const vfW = width - 72;
    const vfH = 854;

    ctx.save();
    drawRoundedRect(ctx, vfX, vfY, vfW, vfH, 34);
    ctx.clip();

    const vfGrad = ctx.createLinearGradient(vfX, vfY, vfX + vfW, vfY + vfH);
    vfGrad.addColorStop(0, '#1A211C');
    vfGrad.addColorStop(0.48, '#101511');
    vfGrad.addColorStop(1, '#1C251F');
    ctx.fillStyle = vfGrad;
    ctx.fillRect(vfX, vfY, vfW, vfH);

    // Subtle studio rim light silhouette
    const rimGrad = ctx.createRadialGradient(
      vfX + vfW * 0.5,
      vfY + vfH * 0.44,
      20,
      vfX + vfW * 0.5,
      vfY + vfH * 0.44,
      280,
    );
    rimGrad.addColorStop(0, 'rgba(196, 241, 53, 0.14)');
    rimGrad.addColorStop(0.65, 'rgba(244, 247, 244, 0.03)');
    rimGrad.addColorStop(1, 'rgba(11, 15, 12, 0)');
    ctx.fillStyle = rimGrad;
    ctx.fillRect(vfX, vfY, vfW, vfH);

    // Rule-of-thirds precision grid
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.1)';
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
    const ry = vfY + vfH * 0.42;
    ctx.strokeStyle = '#C4F135';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(rx - 52, ry - 52, 104, 104);

    // Lyric Quote Card overlay preview inside Studio Viewfinder
    drawRoundedRect(ctx, vfX + 32, vfY + vfH - 210, vfW - 64, 134, 20);
    ctx.fillStyle = 'rgba(11, 15, 12, 0.82)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#C4F135';
    ctx.font = '600 15px "DM Mono", monospace';
    ctx.fillText('LYRIC QUOTE CARD · REFOURX STUDIO', vfX + 54, vfY + vfH - 172);
    ctx.fillStyle = '#F4F7F4';
    ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('"Frequencies stay alive in the dark."', vfX + 54, vfY + vfH - 130);
    ctx.fillStyle = '#8E9890';
    ctx.font = '500 17px "DM Mono", monospace';
    ctx.fillText('Nocturne in Obsidian · 01:54', vfX + 54, vfY + vfH - 96);

    // Viewfinder HUD text
    ctx.fillStyle = '#F4F7F4';
    ctx.font = '600 20px "DM Mono", monospace';
    ctx.fillText('F04 · OBSIDIAN 400', vfX + 28, vfY + 46);
    ctx.fillStyle = '#8E9890';
    ctx.fillText('ISO 400  1/125  f/1.8', vfX + 28, vfY + vfH - 26);
    ctx.restore();

    drawRoundedRect(ctx, vfX, vfY, vfW, vfH, 34);
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.1)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 12-Filter Film Strip
    const filters = ['RAW', 'OBSIDIAN', 'MONO 400', 'VELVET', 'NOIR'];
    const stripY = 1018;
    filters.forEach((name, idx) => {
      const fx = 42 + idx * 130;
      const active = idx === 2;
      drawRoundedRect(ctx, fx, stripY, 114, 96, 18);
      ctx.fillStyle = active ? '#18201A' : '#121713';
      ctx.fill();
      ctx.strokeStyle = active ? '#C4F135' : 'rgba(244, 247, 244, 0.08)';
      ctx.lineWidth = active ? 2.5 : 1.5;
      ctx.stroke();

      ctx.fillStyle = active ? '#C4F135' : '#8E9890';
      ctx.font = '600 16px "DM Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(name, fx + 57, stripY + 56);
    });
    ctx.textAlign = 'left';

    // Shutter Row
    const shY = 1222;
    const cx = width * 0.5;
    ctx.beginPath();
    ctx.arc(cx, shY, 54, 0, Math.PI * 2);
    ctx.strokeStyle = '#F4F7F4';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, shY, 43, 0, Math.PI * 2);
    ctx.fillStyle = '#F4F7F4';
    ctx.fill();

    // ReFourX Studio Bottom Strip
    drawRoundedRect(ctx, 42, 1336, width - 84, 134, 28);
    ctx.fillStyle = '#141815';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawRefourxX(ctx, 72, 1368, 28, '#141815');

    ctx.fillStyle = '#F4F7F4';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ReFourX Cam & Studio', 114, 1390);

    ctx.fillStyle = '#8E9890';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('12 FILTER FILM · VIDEO LIRIK · QUOTE CARD', 72, 1436);

    // Home bar
    ctx.fillStyle = 'rgba(244, 247, 244, 0.36)';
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
 * 2x DPR OLED Texture: ReFourX Desktop v12.1 Widescreen Application Interface
 */
export function createLaptopDesktopTexture(maxAnisotropy = 8): THREE.CanvasTexture {
  const width = 1920;
  const height = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Deep Matte Obsidian desktop window
    ctx.fillStyle = '#0B0F0C';
    ctx.fillRect(0, 0, width, height);

    // Top Window Bar
    ctx.fillStyle = '#121713';
    ctx.fillRect(0, 0, width, 68);
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 68);
    ctx.lineTo(width, 68);
    ctx.stroke();

    drawRefourxMiniMark(ctx, 36, 20, 1.05, '#121713');

    ctx.fillStyle = '#8E9890';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('DESKTOP v12.1  ·  GUEST MODE ACTIVE', 210, 41);

    // Window controls (right, minimalist monochrome)
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.36)';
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
    ctx.fillStyle = '#0E130F';
    ctx.fillRect(0, 68, 320, height - 208);
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.07)';
    ctx.beginPath();
    ctx.moveTo(320, 68);
    ctx.lineTo(320, height - 140);
    ctx.stroke();

    const navItems = ['Listen Now', 'Audio Vibe Lab', 'Asisten Suara X', 'ReFourX Studio', 'Offline Deck'];
    navItems.forEach((label, i) => {
      const y = 122 + i * 64;
      if (i === 0) {
        drawRoundedRect(ctx, 24, y - 34, 272, 50, 12);
        ctx.fillStyle = '#18201A';
        ctx.fill();
      }
      ctx.fillStyle = i === 0 ? '#C4F135' : '#8E9890';
      ctx.font = `${i === 0 ? '600' : '500'} 21px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText(label, 48, y);
    });

    // Playlist shortcuts in sidebar
    ctx.fillStyle = '#626D65';
    ctx.font = '600 15px "DM Mono", monospace';
    ctx.fillText('MIGRATED · TAKT / KLYX', 48, 494);

    const playlists = ['Late Night Obsidian', 'Slowed + Reverb Cuts', 'Lo-Fi Architecture', 'Offline Commute'];
    playlists.forEach((pl, i) => {
      ctx.fillStyle = '#A7B0A9';
      ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(pl, 48, 540 + i * 48);
    });

    // Center Main Panel: Now Playing Hero & Queue
    const mainX = 368;
    const mainW = 920;

    // Featured Cover Card
    drawRoundedRect(ctx, mainX, 112, mainW, 380, 28);
    const cardGrad = ctx.createLinearGradient(mainX, 112, mainX + mainW, 492);
    cardGrad.addColorStop(0, '#161D18');
    cardGrad.addColorStop(1, '#0F1410');
    ctx.fillStyle = cardGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Square Album Art on left of Hero card
    drawRoundedRect(ctx, mainX + 36, 148, 308, 308, 22);
    ctx.fillStyle = '#0B0F0C';
    ctx.fill();
    for (let r = 1; r <= 5; r++) {
      ctx.beginPath();
      ctx.arc(mainX + 190, 302, r * 26, 0, Math.PI * 2);
      ctx.strokeStyle = r === 3 ? 'rgba(196, 241, 53, 0.48)' : 'rgba(244, 247, 244, 0.14)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    drawRefourxX(ctx, mainX + 170, 282, 40, '#0B0F0C');

    // Track Heading in Center Panel
    ctx.fillStyle = '#C4F135';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('NOW PLAYING · VIBE LAB · A-B LOOP', mainX + 384, 210);

    ctx.fillStyle = '#F4F7F4';
    ctx.font = '700 44px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Nocturne in Obsidian', mainX + 384, 276);

    ctx.fillStyle = '#A7B0A9';
    ctx.font = '500 24px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ReFourX Acoustic Lab · Master v12.1', mainX + 384, 322);

    // Acid Lime Playing button + Vibe preset info
    drawRoundedRect(ctx, mainX + 384, 368, 174, 56, 28);
    ctx.fillStyle = '#C4F135';
    ctx.fill();
    ctx.fillStyle = '#0B0F0C';
    ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Playing', mainX + 434, 403);

    ctx.fillStyle = '#8E9890';
    ctx.font = '500 18px "DM Mono", monospace';
    ctx.fillText('SPEED 0.88x · 8D SPATIAL', mainX + 584, 403);

    // Track Queue Rows below Hero Card
    const queue = [
      { idx: '01', title: 'Nocturne in Obsidian', artist: 'ReFourX Acoustic Lab', dur: '4:12', active: true },
      { idx: '02', title: 'Midnight Over Shibuya (Slowed)', artist: 'Haruto Sato Quartet', dur: '5:18', active: false },
      { idx: '03', title: 'Glass Pavilion', artist: 'Nadia Kusuma', dur: '3:42', active: false },
      { idx: '04', title: 'Analog Horizon (8D Mix)', artist: 'Studio Monochrome', dur: '4:51', active: false },
      { idx: '05', title: 'Quiet Frequency', artist: 'Vespera Trio', dur: '3:59', active: false },
    ];

    queue.forEach((track, i) => {
      const ry = 556 + i * 94;
      drawRoundedRect(ctx, mainX, ry, mainW, 78, 16);
      ctx.fillStyle = track.active ? '#141815' : 'rgba(244, 247, 244, 0.02)';
      ctx.fill();
      if (track.active) {
        ctx.strokeStyle = 'rgba(196, 241, 53, 0.25)';
        ctx.stroke();
      }

      ctx.fillStyle = track.active ? '#C4F135' : '#8E9890';
      ctx.font = '500 19px "DM Mono", monospace';
      ctx.fillText(track.idx, mainX + 28, ry + 46);

      ctx.fillStyle = '#F4F7F4';
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(track.title, mainX + 90, ry + 36);

      ctx.fillStyle = '#8E9890';
      ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(track.artist, mainX + 90, ry + 62);

      ctx.fillStyle = '#8E9890';
      ctx.font = '500 19px "DM Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(track.dur, mainX + mainW - 30, ry + 46);
      ctx.textAlign = 'left';
    });

    // Right Inspector: Audio Vibe Lab + 10-Band DSP + 400% Volume Booster
    const inspX = 1332;
    const inspW = 544;
    drawRoundedRect(ctx, inspX, 112, inspW, 912, 28);
    ctx.fillStyle = '#121713';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#F4F7F4';
    ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Audio Vibe Lab & DSP', inspX + 36, 164);

    ctx.fillStyle = '#8E9890';
    ctx.font = '500 17px "DM Mono", monospace';
    ctx.fillText('SLOWED+REVERB · NIGHTCORE · 8D', inspX + 36, 198);

    // 10 Vertical Sliders
    const bands = ['32', '64', '125', '250', '500', '1K', '2K', '4K', '8K', '16K'];
    const levels = [0.68, 0.8, 0.62, 0.48, 0.54, 0.64, 0.74, 0.82, 0.7, 0.66];
    const sliderTop = 248;
    const sliderH = 340;
    bands.forEach((b, i) => {
      const sx = inspX + 46 + i * 49;
      ctx.fillStyle = 'rgba(244, 247, 244, 0.1)';
      drawRoundedRect(ctx, sx, sliderTop, 8, sliderH, 4);
      ctx.fill();

      const fillH = sliderH * levels[i];
      ctx.fillStyle = i === 1 || i === 7 ? '#C4F135' : '#F4F7F4';
      drawRoundedRect(ctx, sx, sliderTop + sliderH - fillH, 8, fillH, 4);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(sx + 4, sliderTop + sliderH - fillH, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#F4F7F4';
      ctx.fill();

      ctx.fillStyle = '#8E9890';
      ctx.font = '500 14px "DM Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(b, sx + 4, sliderTop + sliderH + 34);
    });
    ctx.textAlign = 'left';

    // Volume Booster 400% Module
    drawRoundedRect(ctx, inspX + 36, 684, inspW - 72, 296, 22);
    ctx.fillStyle = '#141815';
    ctx.fill();
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.08)';
    ctx.stroke();

    ctx.fillStyle = '#8E9890';
    ctx.font = '500 17px "DM Mono", monospace';
    ctx.fillText('VOLUME BOOSTER', inspX + 64, 734);

    ctx.fillStyle = '#F4F7F4';
    ctx.font = '700 62px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('400%', inspX + 64, 816);

    ctx.fillStyle = '#8E9890';
    ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Soft limiter engaged · 0.0 dBFS ceiling', inspX + 64, 858);

    // Boost bar
    ctx.fillStyle = 'rgba(244, 247, 244, 0.12)';
    drawRoundedRect(ctx, inspX + 64, 902, inspW - 128, 12, 6);
    ctx.fill();
    ctx.fillStyle = '#C4F135';
    drawRoundedRect(ctx, inspX + 64, 902, (inspW - 128) * 0.78, 12, 6);
    ctx.fill();

    // Bottom Full-Width Transport Deck
    ctx.fillStyle = '#121713';
    ctx.fillRect(0, height - 140, width, 140);
    ctx.strokeStyle = 'rgba(244, 247, 244, 0.08)';
    ctx.beginPath();
    ctx.moveTo(0, height - 140);
    ctx.lineTo(width, height - 140);
    ctx.stroke();

    // Left track mini info
    ctx.fillStyle = '#F4F7F4';
    ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('Nocturne in Obsidian', 44, height - 74);
    ctx.fillStyle = '#8E9890';
    ctx.font = '400 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ReFourX Acoustic Lab · Asisten Suara X', 44, height - 44);

    // Center transport & progress
    ctx.beginPath();
    ctx.arc(width * 0.5, height - 88, 28, 0, Math.PI * 2);
    ctx.fillStyle = '#C4F135';
    ctx.fill();
    ctx.fillStyle = '#0B0F0C';
    ctx.fillRect(width * 0.5 - 9, height - 99, 6, 22);
    ctx.fillRect(width * 0.5 + 3, height - 99, 6, 22);

    ctx.fillStyle = 'rgba(244, 247, 244, 0.14)';
    drawRoundedRect(ctx, width * 0.5 - 320, height - 38, 640, 6, 3);
    ctx.fill();
    ctx.fillStyle = '#C4F135';
    drawRoundedRect(ctx, width * 0.5 - 320, height - 38, 310, 6, 3);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}
