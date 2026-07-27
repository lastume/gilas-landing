'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { LIFECYCLE_STAGES, type LifecycleStage } from '@/content/lifecycle';
import { toFa } from '@/lib/fa';
import { createCardGeometry, createCardTexture } from './cardAssets';

/**
 * The interactive 3D representation of an appointment's lifecycle.
 *
 * Layout: a coverflow deck, not a ring.
 * ---------------------------------------------------------------------------
 * The previous version placed the five cards on a circle of radius 5.4 with a
 * 0.52rad step. That had three fatal flaws:
 *
 *   1. The chord between neighbours (2.78) was *narrower* than a card (3.1), so
 *      adjacent cards always intersected.
 *   2. The 119° arc wrapped past 90°, which made card 5's screen-space X
 *      reverse direction (−1.38 → −1.24 → −0.89) and fold back on top of cards
 *      3 and 4 — the "nested inside each other" symptom.
 *   3. `transparent` materials with the default `depthWrite: true` blended in
 *      distance-sorted order, so partially-overlapping cards fused together.
 *
 * The deck below fixes all three. Screen-space X is strictly monotonic in the
 * card index for every active value, every card stays inside the frame, and
 * each one keeps 24–75px of exposed edge depending on viewport. Stacking is
 * pinned with an explicit `renderOrder` instead of being left to the sorter.
 *
 * Cost control: no models and no network textures — the geometry is an extruded
 * rounded rect and each face is a runtime canvas. The whole module is only
 * imported once the section is near the viewport.
 *
 * Accessibility: the canvas is `aria-hidden`. The real controls are the DOM tab
 * list rendered by the parent section, and every stage's full text is present
 * as ordinary prose whether or not WebGL ever loads.
 */

/**
 * Tuned against a numeric layout check across every active index.
 *
 * `fov` in three.js is the *vertical* field of view, so the horizontal extent is
 * `tan(fov/2) * distance * aspect`. These distances are solved for the real
 * container aspect (~1.33–1.46) so the deck fills roughly three-quarters of the
 * frame with 24–96px of exposed edge between neighbours.
 */
const LAYOUT = {
  wide: { cardW: 2.6, spread: 1.02, zStep: 0.72, camZ: 5.9, fov: 45, scale: 0.085 },
  compact: { cardW: 2.6, spread: 0.72, zStep: 0.72, camZ: 5.6, fov: 40, scale: 0.085 },
} as const;

const CARD_H_RATIO = 400 / 640;

/** Aspect the camera distances above were solved for. */
const REFERENCE_ASPECT = 1.34;

/**
 * How much of the deck's off-centre drift is compensated at the group level.
 *
 * With the active card pinned to x=0 the remaining cards fan out to one side,
 * leaving the composition lopsided at the first and last stage. Shifting the
 * group by half the deck's centroid keeps the active card near the middle while
 * balancing the frame.
 */
const RECENTRE = 0.5;

type SceneProps = {
  active: number;
  onSelect: (index: number) => void;
  /** Narrow containers get a tighter deck and a longer lens. */
  compact?: boolean;
};

export default function LifecycleScene({ active, onSelect, compact = false }: SceneProps) {
  const [fontReady, setFontReady] = useState(false);
  const cfg = compact ? LAYOUT.compact : LAYOUT.wide;

  // Persian glyphs must be resolved before they are rasterised onto a canvas,
  // otherwise the labels fall back to a system font mid-render.
  useEffect(() => {
    let cancelled = false;
    void document.fonts.ready.then(() => {
      if (!cancelled) setFontReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Canvas
      aria-hidden="true"
      // Cap the pixel ratio: a 3× phone screen gains nothing visible here and
      // triples the fragment cost.
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      camera={{ position: [0, 0.25, cfg.camZ], fov: cfg.fov }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.02;
      }}
      // `pan-y` keeps vertical page scrolling working over the canvas while the
      // horizontal axis is claimed for dragging between stages.
      style={{ touchAction: 'pan-y' }}
    >
      <Lights />
      <AutoFrame cfg={cfg} />
      <PointerRig compact={compact}>
        <Deck active={active} onSelect={onSelect} ready={fontReady} cfg={cfg} compact={compact} />
      </PointerRig>
    </Canvas>
  );
}

/**
 * Guards against container aspects narrower than the one the layout was solved
 * for. Horizontal extent scales with aspect, so on a narrow box the outer cards
 * would clip; pulling the camera back by the same ratio restores the framing.
 * Wider boxes already have spare room and are left alone.
 */
function AutoFrame({ cfg }: { cfg: Cfg }) {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(1, size.height);
    const distance = cfg.camZ * (REFERENCE_ASPECT / Math.min(aspect, REFERENCE_ASPECT));
    const cam = camera as THREE.PerspectiveCamera;
    cam.position.z = distance;
    cam.fov = cfg.fov;
    cam.updateProjectionMatrix();
  }, [camera, size.width, size.height, cfg]);

  return null;
}

function Lights() {
  return (
    <>
      <ambientLight intensity={1.12} />
      <directionalLight position={[3.5, 5, 6]} intensity={1.3} color="#ffffff" />
      {/* Three tinted rims so the deck belongs to the palette: rose from the
          inline-end, a cool teal answering it from the other side, and a warm
          amber low fill. All three are lighter, desaturated versions of palette
          hues — a light source has to sit well above its pigment or it just
          stains the card faces. Point lights are per-fragment work, so the
          third is kept at a low intensity and a short radius. */}
      <pointLight position={[-5, 1.5, 5]} intensity={26} distance={18} color="#DE3163" />
      <pointLight position={[5, -2, 4]} intensity={14} distance={16} color="#7FB6C4" />
      <pointLight position={[0.5, -4, 3.5]} intensity={9} distance={12} color="#E0B978" />
    </>
  );
}

/**
 * Damped pointer parallax. The deck leans toward the pointer rather than moving
 * the camera, which keeps framing stable and avoids motion sickness. The lean is
 * halved on compact layouts where there is less slack in the frame.
 */
function PointerRig({ children, compact }: { children: React.ReactNode; compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();
  const amount = compact ? 0.5 : 1;

  useFrame((_, delta) => {
    const node = group.current;
    if (!node) return;
    const k = 1 - Math.exp(-4.5 * delta);
    node.rotation.y += (pointer.x * 0.1 * amount - node.rotation.y) * k;
    node.rotation.x += (-pointer.y * 0.06 * amount - node.rotation.x) * k;
  });

  return <group ref={group}>{children}</group>;
}

type Cfg = (typeof LAYOUT)[keyof typeof LAYOUT];

function Deck({
  active,
  onSelect,
  ready,
  cfg,
  compact,
}: SceneProps & { ready: boolean; cfg: Cfg; compact: boolean }) {
  /**
   * A single damped float drives every card's position, so switching stages
   * (click, drag or keyboard) animates as one continuous motion instead of five
   * independent springs that could cross over each other mid-flight.
   */
  const smooth = useRef(active);
  const [, force] = useState(0);
  const dragging = useRef(false);

  const geometry = useMemo(
    () => createCardGeometry(cfg.cardW, cfg.cardW * CARD_H_RATIO, 0.14, 0.09),
    [cfg.cardW],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);

  /* ------------------------------- Drag ---------------------------------
     The on-screen hint tells people they can drag the deck, so dragging has to
     actually work. A horizontal drag scrubs through the stages; the threshold
     is generous enough that a sloppy tap still registers as a click. */
  const { gl, size } = useThree();
  useEffect(() => {
    const el = gl.domElement;
    let startX = 0;
    let startActive = active;
    let pointerId: number | null = null;

    const unitsPerCard = size.width / 5;

    const down = (event: PointerEvent) => {
      if (!event.isPrimary) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startActive = Math.round(smooth.current);
      dragging.current = false;
    };

    const move = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return;
      const dx = event.clientX - startX;
      if (!dragging.current && Math.abs(dx) < 8) return;
      dragging.current = true;
      // RTL-agnostic: dragging right always walks toward earlier stages, which
      // matches the deck's on-screen direction rather than reading order.
      const delta = -dx / unitsPerCard;
      const next = Math.round(
        Math.min(LIFECYCLE_STAGES.length - 1, Math.max(0, startActive + delta)),
      );
      if (next !== Math.round(smooth.current)) onSelect(next);
    };

    const up = (event: PointerEvent) => {
      if (pointerId !== event.pointerId) return;
      pointerId = null;
      // Let the click handler run first, then clear the flag.
      window.setTimeout(() => {
        dragging.current = false;
      }, 0);
    };

    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, [gl, size.width, active, onSelect]);

  useFrame((_, delta) => {
    const k = 1 - Math.exp(-7 * delta);
    const next = smooth.current + (active - smooth.current) * k;
    if (Math.abs(next - smooth.current) > 0.0002) {
      smooth.current = next;
      force((n) => n + 1);
    } else if (smooth.current !== active) {
      smooth.current = active;
      force((n) => n + 1);
    }
  });

  /* Centroid of the fan, in cards. Shifting the group by half of it keeps the
     composition balanced at the first and last stage instead of pushing the
     whole deck to one side of the frame. Derived from the damped value, so it
     animates with everything else. */
  const centroid = (LIFECYCLE_STAGES.length - 1) / 2 - smooth.current;
  const groupX = -centroid * cfg.spread * RECENTRE;

  return (
    <group position={[groupX, 0, 0]}>
      {LIFECYCLE_STAGES.map((stage, index) => (
        <Card
          key={stage.id}
          stage={stage}
          index={index}
          offset={index - smooth.current}
          geometry={geometry}
          ready={ready}
          cfg={cfg}
          compact={compact}
          onSelect={onSelect}
          wasDragging={dragging}
        />
      ))}
    </group>
  );
}

function Card({
  stage,
  index,
  offset,
  geometry,
  ready,
  cfg,
  compact,
  onSelect,
  wasDragging,
}: {
  stage: LifecycleStage;
  index: number;
  offset: number;
  geometry: THREE.ExtrudeGeometry;
  ready: boolean;
  cfg: Cfg;
  compact: boolean;
  onSelect: (index: number) => void;
  wasDragging: React.RefObject<boolean>;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const texture = useMemo(
    () => (ready ? createCardTexture(stage, toFa(stage.index), compact) : null),
    [ready, stage, compact],
  );
  useEffect(() => () => texture?.dispose(), [texture]);

  /* A softened |offset|: keeps every expression continuous through zero so the
     deck never kinks as the active card passes the centre. */
  const dist = Math.sqrt(offset * offset + 0.03);
  const focus = Math.max(0, 1 - dist); // 1 on the active card, 0 by one step out

  const x = offset * cfg.spread;
  const z = -dist * cfg.zStep + focus * 0.28;
  const y = -dist * 0.05;
  const scale = (1 / (1 + dist * cfg.scale)) * (1 + focus * 0.04 + (hovered ? 0.02 : 0));
  // Coverflow turn: cards angle away from the centre, the active one squares up.
  const rotY = -offset * 0.2;
  const rotZ = offset * 0.012;

  /**
   * Depth is expressed by dimming the card's albedo rather than by fading it
   * out. Opaque cards are the whole point: with `transparent: false` the depth
   * buffer resolves overlaps exactly, so two cards physically cannot blend into
   * one another — the old nesting artefact is impossible by construction, not
   * merely tuned away. It also keeps every card solid and legible instead of a
   * translucent ghost on a near-white background.
   */
  const tint = 1 - Math.min(dist, 4) * 0.055 + (hovered ? 0.03 : 0);

  useFrame(() => {
    const node = mesh.current;
    if (!node) return;
    node.position.set(x, y, z);
    node.rotation.set(0, rotY, rotZ);
    node.scale.setScalar(scale);
    const material = node.material as THREE.MeshStandardMaterial;
    const t = Math.min(1, tint);
    // Very slightly warm so dimmed cards read as shaded paper, not grey plastic.
    material.color.setRGB(t, t * 0.988, t * 0.992);
    material.emissiveIntensity = 0.02 + focus * 0.06;
  });

  return (
    <mesh
      ref={mesh}
      geometry={geometry}
      /**
       * Opaque cards are already resolved exactly by the depth buffer; this just
       * pins the draw order front-to-back so the GPU can reject occluded
       * fragments early.
       */
      renderOrder={100 - Math.round(dist * 10)}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = '';
      }}
      onClick={(event) => {
        event.stopPropagation();
        // Suppress the click that terminates a drag.
        if (wasDragging.current) return;
        onSelect(index);
      }}
    >
      <meshStandardMaterial
        map={texture ?? undefined}
        color={texture ? '#ffffff' : stage.color}
        roughness={0.44}
        metalness={0.03}
        emissive={new THREE.Color(stage.color)}
        emissiveIntensity={0.03}
      />
    </mesh>
  );
}
