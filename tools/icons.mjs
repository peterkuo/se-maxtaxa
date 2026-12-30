// Nordic house-and-blocks artwork for se-maxtaxa (180, 192, 512 PNG).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}
function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const nx = (x + 0.5) / n;
      const ny = (y + 0.5) / n;
      // Roof triangle + house walls + warm gold sun/window dot
      const inRoof = ny >= 0.22 && ny <= 0.48 && Math.abs(nx - 0.5) <= (ny - 0.22) * 1.18;
      const inRoofHollow = ny >= 0.30 && ny <= 0.48 && Math.abs(nx - 0.5) <= (ny - 0.30) * 1.12;
      const inWalls = ny >= 0.46 && ny <= 0.78 && Math.abs(nx - 0.5) <= 0.26;
      const inWallHollow = ny >= 0.52 && ny <= 0.72 && Math.abs(nx - 0.5) <= 0.19;
      const distDot = Math.hypot(nx - 0.5, ny - 0.62);
      const isDot = distDot <= 0.068;
      const isStroke = (inRoof && !inRoofHollow) || (inWalls && !inWallHollow);
      const color = isDot ? 0xf2c14e : (isStroke ? 0xf7f6f1 : 0x13505b);
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
