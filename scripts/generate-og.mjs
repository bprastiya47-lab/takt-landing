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
  const steps = Math.max(120, Math.round(radius * 4));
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

// 1. Base background (#0B0F0C)
fillRect(0, 0, WIDTH, HEIGHT, 11, 15, 12, 255);

// 2. Subtle millimeter grid
for (let x = 0; x < WIDTH; x += 48) {
  for (let y = 0; y < HEIGHT; y++) setPixel(x, y, 198, 244, 50, 14);
}
for (let y = 0; y < HEIGHT; y += 48) {
  for (let x = 0; x < WIDTH; x++) setPixel(x, y, 198, 244, 50, 14);
}

// 3. Stage frame border
drawRectStroke(36, 36, WIDTH - 72, HEIGHT - 72, 198, 244, 50, 72);

// 4. Concentric frequency rings on right
for (let i = 1; i <= 5; i++) {
  drawCircle(860, 315, i * 54, 198, 244, 50, i === 4 ? 52 : 24);
}

// 5. Multi-harmonic oscilloscope wave
for (let x = 48; x < WIDTH - 48; x++) {
  const norm = (x - 48) / (WIDTH - 96);
  const env = Math.sin(norm * Math.PI);
  const y1 = 330 + (Math.sin(x * 0.014) * 58 + Math.cos(x * 0.031) * 20) * env;
  const y2 = 330 + (Math.sin(x * 0.022 + 1.2) * 32) * env;

  for (let dy = -1; dy <= 1; dy++) {
    setPixel(x, y1 + dy, 198, 244, 50, dy === 0 ? 220 : 90);
  }
  setPixel(x, y2, 237, 235, 227, 95);
}

// 6. Clean geometric TAKT block letters (5x7 bitmap scaled x14)
const FONT = {
  T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
  A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
  K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
};

const word = ['T', 'A', 'K', 'T'];
const scale = 14;
const startX = 96;
const startY = 196;

word.forEach((ch, idx) => {
  const glyph = FONT[ch];
  const ox = startX + idx * (6 * scale);
  glyph.forEach((row, ry) => {
    for (let rx = 0; rx < row.length; rx++) {
      if (row[rx] === '1') {
        fillRect(ox + rx * scale, startY + ry * scale, scale - 2, scale - 2, 237, 235, 227, 255);
      }
    }
  });
});

// Lime accent bar under wordmark
fillRect(96, 326, 160, 6, 198, 244, 50, 255);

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
