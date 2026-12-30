import fs from "fs";
import path from "path";
import { randomBytes } from "crypto";

const ROOT = path.join(process.cwd(), "public/images/product-design");
const MAX_BYTES = 12 * 1024 * 1024;

type Measured = { width: number; height: number; ext: "png" | "jpg" | "gif" | "webp"; animated: boolean };

function measure(buf: Buffer): Measured | null {
  if (buf.length >= 24 && buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20), ext: "png", animated: false };
  }
  if (buf.length >= 10 && buf.toString("ascii", 0, 3) === "GIF") {
    return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8), ext: "gif", animated: true };
  }
  if (
    buf.length >= 30 &&
    buf.toString("ascii", 0, 4) === "RIFF" &&
    buf.toString("ascii", 8, 12) === "WEBP"
  ) {
    const format = buf.toString("ascii", 12, 16);
    if (format === "VP8X") {
      return {
        width: 1 + buf.readUIntLE(24, 3),
        height: 1 + buf.readUIntLE(27, 3),
        ext: "webp",
        animated: (buf[20] & 0x02) !== 0,
      };
    }
    if (format === "VP8 ") {
      return {
        width: buf.readUInt16LE(26) & 0x3fff,
        height: buf.readUInt16LE(28) & 0x3fff,
        ext: "webp",
        animated: false,
      };
    }
    if (format === "VP8L") {
      const bits = buf.readUInt32LE(21);
      return {
        width: (bits & 0x3fff) + 1,
        height: ((bits >> 14) & 0x3fff) + 1,
        ext: "webp",
        animated: false,
      };
    }
  }
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) break;
      const marker = buf[offset + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return {
          height: buf.readUInt16BE(offset + 5),
          width: buf.readUInt16BE(offset + 7),
          ext: "jpg",
          animated: false,
        };
      }
      if (marker === 0xd9 || marker === 0xda) break;
      const size = buf.readUInt16BE(offset + 2);
      if (size < 2) break;
      offset += 2 + size;
    }
  }
  return null;
}

export function saveStudyImage(
  slug: string,
  bytes: Buffer,
): { src: string; width: number; height: number; animated?: boolean } | null {
  if (!/^[a-z0-9-]+$/.test(slug) || bytes.length < 16 || bytes.length > MAX_BYTES) return null;
  const measured = measure(bytes);
  if (!measured || measured.width < 1 || measured.height < 1) return null;
  if (measured.width > 8000 || measured.height > 8000) return null;

  const directory = path.join(ROOT, slug);
  const filename = `edit-${Date.now().toString(36)}-${randomBytes(4).toString("hex")}.${measured.ext}`;
  fs.mkdirSync(directory, { recursive: true });
  const file = path.join(directory, filename);
  if (!file.startsWith(directory + path.sep)) return null;
  fs.writeFileSync(file, bytes);
  return {
    src: `/images/product-design/${slug}/${filename}`,
    width: measured.width,
    height: measured.height,
    ...(measured.animated ? { animated: true } : {}),
  };
}
