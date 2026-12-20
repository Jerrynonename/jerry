// 生成安卓启动图标（纯 Node，无第三方依赖）：粉色圆角底 + 白色衣架
// 用法：node tools/gen-icons.js  （输出到 res/mipmap-*/ic_launcher.png）
const fs = require("fs"), path = require("path"), zlib = require("zlib");

const CRC = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c; }
  return b => { let c = -1; for (let i = 0; i < b.length; i++) c = t[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
})();
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(CRC(td));
  return Buffer.concat([len, td, crc]);
}
function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4); }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr), chunk("IDAT", zlib.deflateSync(raw)), chunk("IEND", Buffer.alloc(0))
  ]);
}
function segDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy;
  let t = L2 ? ((px - ax) * dx + (py - ay) * dy) / L2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}
const clamp01 = v => Math.max(0, Math.min(1, v));

function icon(S) {
  const buf = Buffer.alloc(S * S * 4);
  const m = S * 0.03, r = S * 0.2, w = S * 0.06, half = (S - 2 * m) / 2;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = (y * S + x) * 4;
    // 圆角矩形 SDF
    const qx = Math.abs(x - S / 2) - (half - r), qy = Math.abs(y - S / 2) - (half - r);
    const dOut = Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
    const aEdge = clamp01(0.5 - dOut);
    if (aEdge <= 0) continue;
    // 粉色渐变背景
    const t = y / S;
    let R = 255 + (232 - 255) * t, G = 143 + (79 - 143) * t, B = 181 + (138 - 181) * t;
    // 白色衣架：钩子圆环 + 立杆 + 三角架 + 横杆
    let d = Math.abs(Math.hypot(x - 0.5 * S, y - 0.20 * S) - 0.06 * S);
    d = Math.min(d, segDist(x, y, 0.5 * S, 0.26 * S, 0.5 * S, 0.34 * S));
    d = Math.min(d, segDist(x, y, 0.5 * S, 0.34 * S, 0.17 * S, 0.63 * S));
    d = Math.min(d, segDist(x, y, 0.5 * S, 0.34 * S, 0.83 * S, 0.63 * S));
    d = Math.min(d, segDist(x, y, 0.17 * S, 0.63 * S, 0.83 * S, 0.63 * S));
    const a = clamp01(0.5 + (w / 2 - d));
    R = R * (1 - a) + 255 * a; G = G * (1 - a) + 255 * a; B = B * (1 - a) + 255 * a;
    buf[i] = Math.round(R); buf[i + 1] = Math.round(G); buf[i + 2] = Math.round(B);
    buf[i + 3] = Math.round(255 * aEdge);
  }
  // iOS 应用图标需不透明：在编码前把圆角外的透明像素填成底色
  for (let i = 3; i < buf.length; i += 4) {
    if (buf[i] === 0) { buf[i - 3] = 255; buf[i - 2] = 233; buf[i - 1] = 242; buf[i] = 255; }
  }
  return png(S, S, buf);
}

const S = 1024;
const buf = icon(S);
const out = path.join(__dirname, "Assets.xcassets", "AppIcon.appiconset", "icon1024.png");
fs.writeFileSync(out, buf);
console.log("ICON_OK", out);
