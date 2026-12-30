import * as THREE from "three";

function mulberry(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) {
    throw new Error("Could not acquire 2D canvas context for procedural library textures.");
  }
  return [c, ctx];
}

/**
 * Rich dark walnut wood grain texture (procedural, zero external URLs).
 */
export function createWalnutTexture(repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  const [c, g] = makeCanvas(512, 512);
  const rand = mulberry(1842);

  g.fillStyle = "#3a2518";
  g.fillRect(0, 0, 512, 512);

  // Subtle plank tonal bands
  for (let i = 0; i < 6; i++) {
    const x = i * (512 / 6);
    const shade = 10 + Math.floor(rand() * 14);
    g.fillStyle = `rgba(${40 + shade}, ${24 + Math.floor(shade * 0.6)}, ${14 + Math.floor(shade * 0.35)}, 0.45)`;
    g.fillRect(x, 0, 512 / 6, 512);
    g.fillStyle = "rgba(18, 10, 6, 0.38)";
    g.fillRect(x, 0, 2, 512);
  }

  // Organic vertical wood fibers
  for (let i = 0; i < 320; i++) {
    const x0 = rand() * 512;
    const amp = 2 + rand() * 8;
    const freq = 0.01 + rand() * 0.025;
    const ph = rand() * Math.PI * 2;
    const dark = rand() < 0.55;
    g.strokeStyle = dark
      ? `rgba(22, 13, 8, ${0.22 + rand() * 0.35})`
      : `rgba(112, 74, 46, ${0.12 + rand() * 0.22})`;
    g.lineWidth = dark ? 0.8 + rand() * 1.4 : 0.7 + rand() * 1.8;
    g.beginPath();
    for (let y = 0; y <= 512; y += 16) {
      const x = x0 + Math.sin(y * freq + ph) * amp;
      if (y === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Honed dark limestone / warm travertine inlaid floor texture.
 */
export function createFloorTileTexture(repeatX = 6, repeatY = 26): THREE.CanvasTexture {
  const [c, g] = makeCanvas(512, 512);
  const rand = mulberry(4409);

  g.fillStyle = "#261f1a";
  g.fillRect(0, 0, 512, 512);

  const tiles = 2;
  const size = 512 / tiles;
  for (let ty = 0; ty < tiles; ty++) {
    for (let tx = 0; tx < tiles; tx++) {
      const base = 36 + Math.floor(rand() * 12);
      g.fillStyle = `rgb(${base + 8}, ${base}, ${base - 6})`;
      g.fillRect(tx * size + 2, ty * size + 2, size - 4, size - 4);

      // Subtle stone veining
      for (let v = 0; v < 22; v++) {
        g.strokeStyle =
          rand() < 0.5
            ? `rgba(182, 148, 91, ${0.025 + rand() * 0.04})`
            : `rgba(15, 11, 8, ${0.08 + rand() * 0.14})`;
        g.lineWidth = 0.8 + rand() * 1.4;
        g.beginPath();
        const sy = ty * size + rand() * size;
        g.moveTo(tx * size + 4, sy);
        g.bezierCurveTo(
          tx * size + size * 0.35,
          sy + (rand() - 0.5) * 40,
          tx * size + size * 0.65,
          sy + (rand() - 0.5) * 40,
          tx * size + size - 4,
          sy + (rand() - 0.5) * 28,
        );
        g.stroke();
      }

      // Fine hairline mortar
      g.strokeStyle = "rgba(18, 14, 11, 0.72)";
      g.lineWidth = 3;
      g.strokeRect(tx * size + 1.5, ty * size + 1.5, size - 3, size - 3);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  return tex;
}

/**
 * Striated ivory page-block texture for realistic 3D hardcover volumes.
 */
export function createPageEdgeTexture(): THREE.CanvasTexture {
  const [c, g] = makeCanvas(256, 256);
  const rand = mulberry(771);

  g.fillStyle = "#e6d8be";
  g.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 2) {
    const shade = Math.floor(rand() * 24);
    g.fillStyle =
      x % 4 === 0
        ? `rgba(${198 + shade}, ${180 + shade}, ${148 + shade}, 0.85)`
        : `rgba(${235 - shade * 0.5}, ${222 - shade * 0.5}, ${195 - shade * 0.5}, 0.9)`;
    g.fillRect(x, 0, 2, 256);
  }

  // Soft edge darkening toward spine and fore-edge
  const grad = g.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, "rgba(68, 48, 28, 0.25)");
  grad.addColorStop(0.18, "rgba(68, 48, 28, 0)");
  grad.addColorStop(0.84, "rgba(68, 48, 28, 0)");
  grad.addColorStop(1, "rgba(68, 48, 28, 0.22)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

export type BookCoverTextureSpec = {
  volumeLabel: string;
  title: string;
  subtitle: string;
  discipline: string;
  cloth: string;
  clothDeep: string;
  foil: string;
  muted: string;
  motif: "arch" | "grid" | "compass" | "column" | "meridian" | "folios";
};

function drawCoverMotif(
  g: CanvasRenderingContext2D,
  motif: BookCoverTextureSpec["motif"],
  color: string,
  cx: number,
  cy: number,
  r: number,
) {
  g.save();
  g.strokeStyle = color;
  g.fillStyle = color;
  g.lineWidth = 2.2;
  g.globalAlpha = 0.62;

  switch (motif) {
    case "arch":
      g.beginPath();
      g.arc(cx, cy, r * 0.72, Math.PI, 0, false);
      g.lineTo(cx + r * 0.72, cy + r * 0.9);
      g.moveTo(cx - r * 0.72, cy);
      g.lineTo(cx - r * 0.72, cy + r * 0.9);
      g.stroke();
      g.globalAlpha = 0.4;
      g.beginPath();
      g.arc(cx, cy, r * 0.48, Math.PI, 0, false);
      g.lineTo(cx + r * 0.48, cy + r * 0.9);
      g.moveTo(cx - r * 0.48, cy);
      g.lineTo(cx - r * 0.48, cy + r * 0.9);
      g.stroke();
      break;
    case "meridian":
      g.beginPath();
      g.arc(cx, cy, r * 0.74, 0, Math.PI * 2);
      g.stroke();
      g.globalAlpha = 0.44;
      g.beginPath();
      g.ellipse(cx, cy, r * 0.36, r * 0.74, 0, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.ellipse(cx, cy, r * 0.74, r * 0.28, 0, 0, Math.PI * 2);
      g.stroke();
      break;
    case "compass":
      g.beginPath();
      g.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
      g.stroke();
      g.beginPath();
      g.moveTo(cx, cy - r * 0.9);
      g.lineTo(cx + r * 0.16, cy);
      g.lineTo(cx, cy + r * 0.9);
      g.lineTo(cx - r * 0.16, cy);
      g.closePath();
      g.stroke();
      break;
    case "grid":
      g.strokeRect(cx - r * 0.68, cy - r * 0.68, r * 1.36, r * 1.36);
      g.globalAlpha = 0.42;
      g.beginPath();
      g.moveTo(cx - r * 0.22, cy - r * 0.68);
      g.lineTo(cx - r * 0.22, cy + r * 0.68);
      g.moveTo(cx + r * 0.22, cy - r * 0.68);
      g.lineTo(cx + r * 0.22, cy + r * 0.68);
      g.moveTo(cx - r * 0.68, cy - r * 0.22);
      g.lineTo(cx + r * 0.68, cy - r * 0.22);
      g.moveTo(cx - r * 0.68, cy + r * 0.22);
      g.lineTo(cx + r * 0.68, cy + r * 0.22);
      g.stroke();
      break;
    case "column":
      g.beginPath();
      g.moveTo(cx - r * 0.7, cy - r * 0.65);
      g.lineTo(cx + r * 0.7, cy - r * 0.65);
      g.moveTo(cx - r * 0.7, cy + r * 0.65);
      g.lineTo(cx + r * 0.7, cy + r * 0.65);
      for (const offset of [-0.46, -0.15, 0.15, 0.46]) {
        g.moveTo(cx + r * offset, cy - r * 0.56);
        g.lineTo(cx + r * offset, cy + r * 0.56);
      }
      g.stroke();
      break;
    case "folios":
      g.strokeRect(cx - r * 0.62, cy - r * 0.55, r * 0.88, r * 1.12);
      g.globalAlpha = 0.45;
      g.strokeRect(cx - r * 0.34, cy - r * 0.68, r * 0.88, r * 1.12);
      g.strokeRect(cx - r * 0.1, cy - r * 0.44, r * 0.82, r * 1.05);
      break;
  }

  g.restore();
}

/**
 * Generates a crisp 2:3 clothbound hardcover front-cover CanvasTexture.
 */
export function createBookCoverTexture(spec: BookCoverTextureSpec): THREE.CanvasTexture {
  const W = 512;
  const H = 768;
  const [c, g] = makeCanvas(W, H);

  // Cloth base gradient
  const grad = g.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, spec.cloth);
  grad.addColorStop(0.55, spec.cloth);
  grad.addColorStop(1, spec.clothDeep);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  // Subtle linen weave
  g.fillStyle = "rgba(255,255,255,0.025)";
  for (let y = 0; y < H; y += 4) g.fillRect(0, y, W, 1);
  g.fillStyle = "rgba(0,0,0,0.045)";
  for (let x = 0; x < W; x += 4) g.fillRect(x, 0, 1, H);

  // Spine hinge shading
  const hinge = g.createLinearGradient(0, 0, 38, 0);
  hinge.addColorStop(0, "rgba(0,0,0,0.42)");
  hinge.addColorStop(0.45, "rgba(255,255,255,0.06)");
  hinge.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = hinge;
  g.fillRect(0, 0, 38, H);

  // Double hairline foil frame
  g.strokeStyle = spec.foil;
  g.globalAlpha = 0.48;
  g.lineWidth = 2;
  g.strokeRect(36, 36, W - 72, H - 72);
  g.globalAlpha = 0.24;
  g.lineWidth = 1;
  g.strokeRect(46, 46, W - 92, H - 92);
  g.globalAlpha = 1;

  // Center emblem
  drawCoverMotif(g, spec.motif, spec.foil, W / 2, H * 0.56, 86);

  // Kicker
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = spec.muted;
  g.font = "500 18px ui-monospace, SFMono-Regular, Menlo, monospace";
  g.fillText(spec.volumeLabel.toUpperCase(), W / 2, 108);

  // Wrapped title
  g.fillStyle = spec.foil;
  g.font = '500 50px Georgia, "Times New Roman", serif';
  const words = spec.title.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (g.measureText(test).width > W - 130 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  let y = 178;
  for (const l of lines.slice(0, 3)) {
    g.fillText(l, W / 2, y);
    y += 58;
  }

  // Discipline italic
  g.fillStyle = spec.muted;
  g.font = 'italic 22px Georgia, "Times New Roman", serif';
  g.fillText(spec.discipline, W / 2, y + 12);

  // Bottom rule & imprint
  g.strokeStyle = spec.foil;
  g.globalAlpha = 0.42;
  g.lineWidth = 1.5;
  g.beginPath();
  g.moveTo(92, H - 108);
  g.lineTo(W - 92, H - 108);
  g.stroke();
  g.globalAlpha = 1;

  g.fillStyle = spec.foil;
  g.font = "500 18px ui-monospace, SFMono-Regular, Menlo, monospace";
  g.fillText("BOOK AUTHOR", W / 2, H - 76);

  g.fillStyle = spec.muted;
  g.font = "400 13px ui-monospace, SFMono-Regular, Menlo, monospace";
  g.fillText(spec.subtitle.toUpperCase(), W / 2, H - 52);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
