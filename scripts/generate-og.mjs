import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const WIDTH = 1200;
const HEIGHT = 630;
const buf = Buffer.alloc(WIDTH * HEIGHT * 4);

function setPixel(x, y, r, g, b, a = 255) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix < 0 || ix >= WIDTH || iy < 0 || iy >= HEIGHT) return;
  const idx = (iy * WIDTH + ix) * 4;
  if (a === 255) {
    buf[idx] = r;
    buf[idx + 1] = g;
    buf[idx + 2] = b;
    buf[idx + 3] = 255;
  } else {
    const alpha = a / 255;
    const inv = 1 - alpha;
    buf[idx] = Math.round(r * alpha + buf[idx] * inv);
    buf[idx + 1] = Math.round(g * alpha + buf[idx + 1] * inv);
    buf[idx + 2] = Math.round(b * alpha + buf[idx + 2] * inv);
    buf[idx + 3] = 255;
  }
}

function drawCircle(cx, cy, radius, r, g, b, a) {
  const steps = Math.max(140, Math.round(radius * 5));
  for (let i = 0; i < steps; i++) {
    const ang = (i / steps) * Math.PI * 2;
    setPixel(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius, r, g, b, a);
  }
}

function drawRectStroke(x0, y0, w, h, r, g, b, a) {
  for (let x = x0; x <= x0 + w; x++) {
    setPixel(x, y0, r, g, b, a);
    setPixel(x, y0 + h, r, g, b, a);
  }
  for (let y = y0; y <= y0 + h; y++) {
    setPixel(x0, y, r, g, b, a);
    setPixel(x0 + w, y, r, g, b, a);
  }
}

function fillRect(x0, y0, w, h, r, g, b, a = 255) {
  for (let y = y0; y < y0 + h; y++) {
    for (let x = x0; x < x0 + w; x++) {
      setPixel(x, y, r, g, b, a);
    }
  }
}

function fillPolygon(points, r, g, b, a = 255) {
  const ys = points.map((p) => p[1]);
  const minY = Math.max(0, Math.floor(Math.min(...ys)));
  const maxY = Math.min(HEIGHT - 1, Math.ceil(Math.max(...ys)));

  for (let y = minY; y <= maxY; y++) {
    const intersections = [];
    for (let i = 0; i < points.length; i++) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[(i + 1) % points.length];
      if ((y1 <= y && y2 > y) || (y2 <= y && y1 > y)) {
        const t = (y - y1) / (y2 - y1);
        intersections.push(x1 + t * (x2 - x1));
      }
    }
    intersections.sort((aVal, bVal) => aVal - bVal);
    for (let i = 0; i < intersections.length; i += 2) {
      const startX = Math.max(0, Math.floor(intersections[i]));
      const endX = Math.min(WIDTH - 1, Math.ceil(intersections[i + 1] ?? startX));
      for (let x = startX; x <= endX; x++) {
        setPixel(x, y, r, g, b, a);
      }
    }
  }
}

function drawRefourxXEmblem(ox, oy, size) {
  const s = size / 40;
  const mapPts = (pts) => pts.map(([px, py]) => [ox + px * s, oy + py * s]);

  // White diagonal (\)
  fillPolygon(
    mapPts([
      [4.5, 4],
      [13.5, 4],
      [35.5, 36],
      [26.5, 36],
    ]),
    244,
    247,
    244,
    255,
  );

  // Obsidian intersection gap (#0B0F0C)
  fillPolygon(
    mapPts([
      [28.5, 4],
      [38.2, 4],
      [11.5, 36],
      [1.8, 36],
    ]),
    11,
    15,
    12,
    255,
  );

  // Acid Lime diagonal (/) #C4F135
  fillPolygon(
    mapPts([
      [26.5, 4],
      [35.5, 4],
      [13.5, 36],
      [4.5, 36],
    ]),
    196,
    241,
    53,
    255,
  );
}

// 1. Matte Obsidian base background (#0B0F0C)
fillRect(0, 0, WIDTH, HEIGHT, 11, 15, 12, 255);

// 2. Subtle architectural grid (#C4F135 @ low alpha)
for (let x = 0; x < WIDTH; x += 48) {
  for (let y = 0; y < HEIGHT; y++) setPixel(x, y, 196, 241, 53, 12);
}
for (let y = 0; y < HEIGHT; y += 48) {
  for (let x = 0; x < WIDTH; x++) setPixel(x, y, 196, 241, 53, 12);
}

// 3. Stage hairline frame border
drawRectStroke(36, 36, WIDTH - 72, HEIGHT - 72, 244, 247, 244, 34);
drawRectStroke(37, 37, WIDTH - 74, HEIGHT - 74, 196, 241, 53, 24);

// 4. Concentric acoustic frequency rings on right
for (let i = 1; i <= 5; i++) {
  drawCircle(930, 315, i * 48, 196, 241, 53, i === 4 ? 70 : 26);
}
// Signature ReFourX X mark inside the right acoustic dial
drawRefourxXEmblem(850, 235, 160);

// 5. Multi-harmonic oscilloscope wave along lower third
for (let x = 48; x < WIDTH - 48; x++) {
  const norm = (x - 48) / (WIDTH - 96);
  const env = Math.sin(norm * Math.PI);
  const y1 = 468 + (Math.sin(x * 0.014) * 34 + Math.cos(x * 0.031) * 14) * env;
  const y2 = 468 + (Math.sin(x * 0.022 + 1.2) * 20) * env;

  for (let dy = -1; dy <= 1; dy++) {
    setPixel(x, y1 + dy, 196, 241, 53, dy === 0 ? 225 : 85);
  }
  setPixel(x, y2, 244, 247, 244, 95);
}

// 6. Crisp geometric bitmap typography for "REFOUR" + signature X + "V12.1"
const FONT = {
  R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
  E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
  U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
  V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
  '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  '.': ['00000', '00000', '00000', '00000', '00000', '01100', '01100'],
};

function drawBitmapWord(word, startX, startY, scale, r, g, b) {
  word.forEach((ch, idx) => {
    const glyph = FONT[ch];
    if (!glyph) return;
    const ox = startX + idx * (6 * scale);
    glyph.forEach((row, ry) => {
      for (let rx = 0; rx < row.length; rx++) {
        if (row[rx] === '1') {
          fillRect(ox + rx * scale, startY + ry * scale, scale - 2, scale - 2, r, g, b, 255);
        }
      }
    });
  });
}

// Render "REFOUR" in #F4F7F4
const wordScale = 12;
const startX = 96;
const startY = 190;
drawBitmapWord(['R', 'E', 'F', 'O', 'U', 'R'], startX, startY, wordScale, 244, 247, 244);

// Render signature two-tone X right next to "REFOUR"
drawRefourxXEmblem(startX + 6 * (6 * wordScale) + 6, startY - 6, 98);

// Acid Lime accent bar under wordmark
fillRect(96, 306, 210, 6, 196, 241, 53, 255);

// Render "V12.1" version tag in #C4F135
drawBitmapWord(['V', '1', '2', '.', '1'], 96, 344, 6, 196, 241, 53);

// Encode PNG
function crc32(data) {
  let c = 0xffffffff;
  for (let i = 0; i < data.length; i++) {
    c ^= data[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

const raw = Buffer.alloc(HEIGHT * (1 + WIDTH * 4));
for (let y = 0; y < HEIGHT; y++) {
  const rowStart = y * (1 + WIDTH * 4);
  raw[rowStart] = 0;
  buf.copy(raw, rowStart + 1, y * WIDTH * 4, (y + 1) * WIDTH * 4);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(WIDTH, 0);
ihdr.writeUInt32BE(HEIGHT, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

const __dirname = dirname(fileURLToPath(import.meta.url));
const outPath = resolve(__dirname, '../public/og.png');
writeFileSync(outPath, png);
console.log(`Generated ${outPath} (${png.length} bytes)`);
