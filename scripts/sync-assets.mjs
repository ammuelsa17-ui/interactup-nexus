import fs from "node:fs";
import path from "node:path";

/**
 * Scans `public/logo`, `public/images/interactup`, and `public/videos/interactup`
 * and writes `src/data/available-assets.json` WITH real pixel dimensions and
 * orientation classification (`portrait` | `square` | `landscape`).
 *
 * Pure built-in Node.js — zero external packages.
 */

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const OUT_FILE = path.join(ROOT, "src", "data", "available-assets.json");

const IMAGE_EXTS = [".svg", ".webp", ".png", ".jpg", ".jpeg"];
const VIDEO_EXTS = [".mp4", ".webm"];

function walkRelative(dirPath, basePublicDir) {
  if (!fs.existsSync(dirPath)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkRelative(full, basePublicDir));
    } else if (entry.isFile()) {
      const rel = "/" + path.relative(basePublicDir, full).split(path.sep).join("/");
      results.push(rel);
    }
  }
  return results;
}

function pickBest(files, extPriority) {
  for (const ext of extPriority) {
    const found = files.find((f) => path.extname(f).toLowerCase() === ext);
    if (found) return found;
  }
  return null;
}

function classifyOrientation(width, height) {
  if (!width || !height) return "landscape";
  const r = width / height;
  if (r < 0.88) return "portrait";
  if (r <= 1.15) return "square";
  return "landscape";
}

function readImageDimensions(absPath) {
  try {
    const ext = path.extname(absPath).toLowerCase();
    const buf = fs.readFileSync(absPath);

    // PNG: width & height at IHDR offset 16..24
    if (
      ext === ".png" &&
      buf.length >= 24 &&
      buf.readUInt32BE(0) === 0x89504e47
    ) {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }

    // JPEG: scan SOF0..SOF3/SOF5..SOF7/SOF9..SOF11/SOF13..SOF15 markers
    if ((ext === ".jpg" || ext === ".jpeg") && buf.length > 4) {
      let offset = 2;
      while (offset < buf.length - 8) {
        if (buf[offset] !== 0xff) {
          offset += 1;
          continue;
        }
        const marker = buf[offset + 1];
        if (
          marker >= 0xc0 &&
          marker <= 0xcf &&
          marker !== 0xc4 &&
          marker !== 0xc8 &&
          marker !== 0xcc
        ) {
          return {
            height: buf.readUInt16BE(offset + 5),
            width: buf.readUInt16BE(offset + 7),
          };
        }
        const segLen = buf.readUInt16BE(offset + 2);
        if (segLen < 2) break;
        offset += 2 + segLen;
      }
    }

    // WebP: VP8X / VP8 / VP8L
    if (
      ext === ".webp" &&
      buf.length >= 30 &&
      buf.toString("ascii", 0, 4) === "RIFF" &&
      buf.toString("ascii", 8, 12) === "WEBP"
    ) {
      const chunk = buf.toString("ascii", 12, 16);
      if (chunk === "VP8X") {
        const w = 1 + buf.readUIntLE(24, 3);
        const h = 1 + buf.readUIntLE(27, 3);
        return { width: w, height: h };
      }
      if (chunk === "VP8 " && buf.length >= 30) {
        return {
          width: buf.readUInt16LE(26) & 0x3fff,
          height: buf.readUInt16LE(28) & 0x3fff,
        };
      }
      if (chunk === "VP8L" && buf.length >= 25) {
        const bits = buf.readUInt32LE(21);
        return {
          width: (bits & 0x3fff) + 1,
          height: ((bits >> 14) & 0x3fff) + 1,
        };
      }
    }

    // SVG: parse viewBox or width/height
    if (ext === ".svg") {
      const text = buf.toString("utf8");
      const vb = text.match(/viewBox\s*=\s*["'][\d.\-]+\s+[\d.\-]+\s+([\d.]+)\s+([\d.]+)["']/i);
      if (vb) {
        return { width: Math.round(Number(vb[1])), height: Math.round(Number(vb[2])) };
      }
      const wM = text.match(/\bwidth\s*=\s*["']([\d.]+)/i);
      const hM = text.match(/\bheight\s*=\s*["']([\d.]+)/i);
      if (wM && hM) {
        return { width: Math.round(Number(wM[1])), height: Math.round(Number(hM[1])) };
      }
    }
  } catch {
    return null;
  }
  return null;
}

const logoFiles = walkRelative(path.join(PUBLIC_DIR, "logo"), PUBLIC_DIR);
const namedLogos = logoFiles.filter((f) => {
  const stem = path.basename(f, path.extname(f)).toLowerCase();
  return stem === "interactup-logo" || stem === "logo";
});
const detectedLogo =
  pickBest(namedLogos, IMAGE_EXTS) ?? pickBest(logoFiles, IMAGE_EXTS);

const imageFiles = walkRelative(
  path.join(PUBLIC_DIR, "images", "interactup"),
  PUBLIC_DIR
).filter((f) => IMAGE_EXTS.includes(path.extname(f).toLowerCase()));

const videoFiles = walkRelative(
  path.join(PUBLIC_DIR, "videos", "interactup"),
  PUBLIC_DIR
).filter((f) => VIDEO_EXTS.includes(path.extname(f).toLowerCase()));

const imagesByBase = {};
for (const file of imageFiles) {
  const ext = path.extname(file).toLowerCase();
  const base = file.slice(0, -ext.length);
  const current = imagesByBase[base];
  if (
    !current ||
    IMAGE_EXTS.indexOf(ext) <
      IMAGE_EXTS.indexOf(path.extname(current).toLowerCase())
  ) {
    imagesByBase[base] = file;
  }
}

const imageMeta = {};
for (const rel of Object.values(imagesByBase)) {
  const abs = path.join(PUBLIC_DIR, rel.slice(1));
  const dims = readImageDimensions(abs);
  if (dims && dims.width > 0 && dims.height > 0) {
    imageMeta[rel] = {
      width: dims.width,
      height: dims.height,
      orientation: classifyOrientation(dims.width, dims.height),
    };
  }
}

const videosByBase = {};
for (const file of videoFiles) {
  const ext = path.extname(file).toLowerCase();
  const base = file.slice(0, -ext.length);
  const current = videosByBase[base];
  if (
    !current ||
    VIDEO_EXTS.indexOf(ext) <
      VIDEO_EXTS.indexOf(path.extname(current).toLowerCase())
  ) {
    videosByBase[base] = file;
  }
}

const manifest = {
  logo: detectedLogo,
  images: Object.keys(imagesByBase)
    .sort()
    .reduce((acc, k) => {
      acc[k] = imagesByBase[k];
      return acc;
    }, {}),
  imageMeta: Object.keys(imageMeta)
    .sort()
    .reduce((acc, k) => {
      acc[k] = imageMeta[k];
      return acc;
    }, {}),
  videos: Object.keys(videosByBase)
    .sort()
    .reduce((acc, k) => {
      acc[k] = videosByBase[k];
      return acc;
    }, {}),
};

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(manifest, null, 2) + "\n", "utf8");

console.log(
  `[sync-assets] logo=${manifest.logo ?? "pending"} | images=${Object.keys(manifest.images).length} | meta=${Object.keys(manifest.imageMeta).length} | videos=${Object.keys(manifest.videos).length}`
);
