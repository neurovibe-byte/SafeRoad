#!/usr/bin/env node
/**
 * Generates SafeRoad app icons / splash / favicon PNGs without any dependency.
 * Pure pixel drawing + PNG encoding via node:zlib.
 *
 * Usage: node scripts/make-icons.js
 */
const zlib = require('zlib');
const fs = require('fs');
const path = require('path');

/* ---------------- PNG encoding ---------------- */

const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

function encodePNG(width, height, pixelAt) {
  const raw = Buffer.alloc((width * 4 + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (width * 4 + 1)] = 0; // filter: none
    for (let x = 0; x < width; x++) {
      const [r, g, b, a] = pixelAt(x, y);
      const o = y * (width * 4 + 1) + 1 + x * 4;
      raw[o] = r;
      raw[o + 1] = g;
      raw[o + 2] = b;
      raw[o + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type: RGBA
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* ---------------- drawing helpers ---------------- */

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (t) => Math.max(0, Math.min(1, t));

function hex(c) {
  return [
    parseInt(c.slice(1, 3), 16),
    parseInt(c.slice(3, 5), 16),
    parseInt(c.slice(5, 7), 16),
    255,
  ];
}

const C = {
  bg: hex('#17191C'),
  bgSoft: hex('#101317'),
  road: hex('#262B31'),
  roadEdge: hex('#EDEDE6'),
  amber: hex('#F2A900'),
  wheel: hex('#0A0C0E'),
  hub: hex('#3A414B'),
  cream: hex('#F6F5F1'),
  white: hex('#FFFFFF'),
  transparent: [0, 0, 0, 0],
};

function inRect(px, py, x, y, w, h) {
  return px >= x && px <= x + w && py >= y && py <= y + h;
}

function inRR(px, py, x, y, w, h, r) {
  if (!inRect(px, py, x, y, w, h)) return false;
  const dx = Math.max(x + r - px, px - (x + w - r), 0);
  const dy = Math.max(y + r - py, py - (y + h - r), 0);
  return dx * dx + dy * dy <= r * r;
}

function inCircle(px, py, cx, cy, r) {
  const dx = px - cx;
  const dy = py - cy;
  return dx * dx + dy * dy <= r * r;
}

function motifPixelAt(x, y, s, opts) {
  const cx = 512 * s;
  const y0 = 96 * s;
  const y1 = 1024 * s;
  const hw0 = 58 * s;
  const hw1 = 400 * s;
  const px = x / s;
  const py = y / s;
  const bg = opts.bg;
  const isMono = !!opts.monochrome;

  // car geometry (in 1024 space)
  const carBodyX = 388, carBodyY = 560, carBodyW = 248, carBodyH = 158, carBodyR = 42;
  const carRoofX = 436, carRoofY = 468, carRoofW = 152, carRoofH = 126, carRoofR = 38;
  const winX = 456, winY = 490, winW = 112, winH = 76, winR = 20;
  const wlX = 372, wrX = 580, wy = 686, ww = 76, wh = 66, wr = 18;
  const hubR = 14 * s;

  const inBody = inRR(px, py, carBodyX, carBodyY, carBodyW, carBodyH, carBodyR);
  const inRoof = inRR(px, py, carRoofX, carRoofY, carRoofW, carRoofH, carRoofR);
  const inWin = inRR(px, py, winX, winY, winW, winH, winR);
  const inWheelL = inRR(px, py, wlX, wy, ww, wh, wr);
  const inWheelR = inRR(px, py, wrX, wy, ww, wh, wr);

  if (inWheelL || inWheelR) {
    const hcx = inWheelL ? wlX + ww / 2 : wrX + ww / 2;
    const hcy = wy + wh / 2 - 4;
    if (inCircle(px, py, hcx, hcy, hubR / s)) return isMono ? [255, 255, 255, 160] : C.hub;
    return isMono ? [255, 255, 255, 200] : C.wheel;
  }
  if (inWin) return isMono ? [255, 255, 255, 60] : C.bgSoft;
  if (inBody || inRoof) return isMono ? [255, 255, 255, 235] : C.amber;

  // road
  if (py >= y0 && py <= y1) {
    const t = (py - y0) / (y1 - y0);
    const hw = lerp(hw0, hw1, t);
    const d = Math.abs(px - cx);
    if (d <= hw) {
      const lineW = lerp(7, 18, t);
      // edge lines
      if (d >= hw - lineW * 2.2 && d <= hw - lineW * 0.6) return isMono ? [255, 255, 255, 120] : C.roadEdge;
      // center dashes (hidden behind car area top)
      const dashW = lerp(9, 26, t);
      if (Math.abs(px - cx) <= dashW / 2) {
        const period = lerp(64, 120, t);
        const dash = lerp(34, 62, t);
        const yy = py - y0;
        if (yy % period < dash) return isMono ? [255, 255, 255, 220] : C.amber;
      }
      return isMono ? [255, 255, 255, 70] : C.road;
    }
  }
  return bg;
}

/* ---------------- outputs ---------------- */

const OUT = path.join(__dirname, '..', 'assets');

function icon1024() {
  return encodePNG(1024, 1024, (x, y) => motifPixelAt(x, y, 1, { bg: C.bg }));
}

function adaptiveForeground() {
  // transparent bg, motif scaled to safe zone (~66%)
  const s = 0.62;
  const off = (1 - s) * 512;
  return encodePNG(1024, 1024, (x, y) => {
    if (x < off - 1 || x > 1024 - off + 1 || y < off - 1 || y > 1024 - off + 1) return C.transparent;
    return motifPixelAt(x - off, y - off, s, { bg: C.bg, monochrome: false });
  });
}

function adaptiveBackground() {
  return encodePNG(1024, 1024, () => C.bg);
}

function adaptiveMonochrome() {
  const s = 0.62;
  const off = (1 - s) * 512;
  return encodePNG(1024, 1024, (x, y) => {
    if (x < off - 1 || x > 1024 - off + 1 || y < off - 1 || y > 1024 - off + 1) return C.transparent;
    const p = motifPixelAt(x - off, y - off, s, { bg: C.transparent, monochrome: true });
    return p[3] === 0 ? C.transparent : [255, 255, 255, p[3]];
  });
}

function splash() {
  const W = 1242;
  const H = 2436;
  const s = 0.52;
  const offX = (W - 1024 * s) / 2;
  const offY = H / 2 - 1024 * s / 2 - 120;
  return encodePNG(W, H, (x, y) => {
    if (x < offX - 1 || x > offX + 1024 * s + 1 || y < offY - 1 || y > offY + 1024 * s + 1) return C.cream;
    return motifPixelAt(x - offX, y - offY, s, { bg: C.bg });
  });
}

function favicon() {
  const S = 48;
  const s = S / 1024;
  return encodePNG(S, S, (x, y) => motifPixelAt(x / s, y / s, 1, { bg: C.bg }));
}

const files = {
  'icon.png': icon1024(),
  'splash.png': splash(),
  'splash-icon.png': adaptiveForeground(),
  'android-icon-foreground.png': adaptiveForeground(),
  'android-icon-background.png': adaptiveBackground(),
  'android-icon-monochrome.png': adaptiveMonochrome(),
  'favicon.png': favicon(),
};

fs.mkdirSync(OUT, { recursive: true });
for (const [name, buf] of Object.entries(files)) {
  const p = path.join(OUT, name);
  fs.writeFileSync(p, buf);
  console.log(`wrote ${p} (${(buf.length / 1024).toFixed(1)} KB)`);
}
