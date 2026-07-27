import * as THREE from 'three';
import type { LifecycleStage } from '@/content/lifecycle';

/**
 * Geometry and texture builders for the lifecycle cards.
 *
 * Both are deliberately generated at runtime from primitives: there is no .glb
 * to download, so the whole 3D scene adds zero network requests beyond the
 * lazily-loaded JS chunk itself.
 */

/** Extruded rounded rectangle — the "card" shape, built once and shared. */
export function createCardGeometry(
  width: number,
  height: number,
  radius: number,
  depth: number,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;

  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.012,
    bevelSegments: 2,
    curveSegments: 8,
  });
  geometry.center();
  // ExtrudeGeometry has no UVs suitable for a front-facing label, so generate a
  // planar mapping from the XY bounds.
  applyPlanarUVs(geometry, width, height);
  geometry.computeVertexNormals();
  return geometry;
}

function applyPlanarUVs(geometry: THREE.BufferGeometry, width: number, height: number): void {
  const position = geometry.attributes.position as THREE.BufferAttribute;
  const uv = new Float32Array(position.count * 2);

  for (let i = 0; i < position.count; i += 1) {
    // The extruded front face points at the camera down +Z, so the texture maps
    // straight through with no mirroring — flipping X here would render the
    // Persian labels back-to-front.
    uv[i * 2] = position.getX(i) / width + 0.5;
    uv[i * 2 + 1] = position.getY(i) / height + 0.5;
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
}

const TEXTURE_WIDTH = 640;
const TEXTURE_HEIGHT = 400;
/** Width of the coloured edge stripe drawn down both sides of a card. */
const SPINE = 14;

/**
 * Draws a stage's label onto a canvas and returns it as a texture.
 *
 * Rendering real Persian text into the 3D scene (rather than abstract shapes) is
 * what makes the object read as part of the product. `direction = 'rtl'` plus
 * `textAlign = 'right'` gives correct Persian shaping and alignment; the caller
 * awaits `document.fonts.ready` first so Vazirmatn is guaranteed to be resolved.
 */
export function createCardTexture(
  stage: LifecycleStage,
  faDigits: string,
  /** Narrow viewports render fewer, larger elements so the card stays legible. */
  compact = false,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = TEXTURE_WIDTH;
  canvas.height = TEXTURE_HEIGHT;

  const ctx = canvas.getContext('2d')!;
  const pad = 44 + SPINE;
  const right = TEXTURE_WIDTH - pad;
  const scale = compact ? 1.24 : 1;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT);

  // Accent wash along the inline-start (right) edge, in this stage's own hue.
  const wash = ctx.createLinearGradient(TEXTURE_WIDTH, 0, TEXTURE_WIDTH * 0.3, TEXTURE_HEIGHT);
  wash.addColorStop(0, hexToRgba(stage.color, 0.2));
  wash.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, TEXTURE_WIDTH, TEXTURE_HEIGHT);

  // Full-height accent spines on *both* vertical edges. Whichever side of a
  // card is left exposed by the deck depends on which way it fans from the
  // active one, so colouring only the inline-start edge left the cards behind
  // showing blank white slivers. With both edges painted, every card in the
  // stack is identifiable by hue no matter where it sits.
  ctx.fillStyle = stage.color;
  ctx.fillRect(TEXTURE_WIDTH - SPINE, 0, SPINE, TEXTURE_HEIGHT);
  ctx.fillRect(0, 0, SPINE, TEXTURE_HEIGHT);

  ctx.direction = 'rtl';
  ctx.textBaseline = 'middle';

  // Step badge.
  const badgeR = 27 * scale;
  const badgeCx = right - badgeR;
  const badgeCy = pad + badgeR;
  ctx.beginPath();
  ctx.arc(badgeCx, badgeCy, badgeR, 0, Math.PI * 2);
  ctx.fillStyle = stage.color;
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 ${Math.round(30 * scale)}px Vazirmatn, sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText(faDigits, badgeCx, badgeCy + 2);

  // Kicker.
  ctx.textAlign = 'right';
  ctx.fillStyle = stage.color;
  ctx.font = `600 ${Math.round(24 * scale)}px Vazirmatn, sans-serif`;
  ctx.fillText(stage.short, badgeCx - badgeR - 18, badgeCy);

  // Title.
  ctx.fillStyle = '#1F181B';
  ctx.font = `700 ${Math.round(40 * scale)}px Vazirmatn, sans-serif`;
  const titleY = badgeCy + badgeR + 52 * scale;
  const titleLines = wrap(ctx, stage.title, TEXTURE_WIDTH - pad * 2, compact ? 2 : 1);
  titleLines.forEach((line, i) => ctx.fillText(line, right, titleY + i * 48 * scale));

  // Body. Dropped entirely on compact cards, where it would be sub-pixel; the
  // DOM panel beside the canvas always carries the full text.
  if (!compact) {
    ctx.fillStyle = '#6F6065';
    ctx.font = '400 25px Vazirmatn, sans-serif';
    const lines = wrap(ctx, stage.body, TEXTURE_WIDTH - pad * 2, 4);
    lines.forEach((line, i) => {
      ctx.fillText(line, right, titleY + 62 + i * 42);
    });
  }

  // Footer rule in the accent hue.
  ctx.fillStyle = hexToRgba(stage.color, 0.28);
  ctx.fillRect(pad, TEXTURE_HEIGHT - pad, TEXTURE_WIDTH - pad * 2, 6);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      if (lines.length === maxLines) return lines;
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

function hexToRgba(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const r = Number.parseInt(value.slice(0, 2), 16);
  const g = Number.parseInt(value.slice(2, 4), 16);
  const b = Number.parseInt(value.slice(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/** True when the browser can actually give us a WebGL context. */
export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      canvas.getContext('webgl2') ??
        canvas.getContext('webgl') ??
        canvas.getContext('experimental-webgl'),
    );
  } catch {
    return false;
  }
}
