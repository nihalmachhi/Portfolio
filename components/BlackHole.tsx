"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef, type MutableRefObject, type PointerEvent } from "react";
import * as THREE from "three";
import { frag, vert } from "./shader";

type Drag = { held: boolean; x: number; y: number; up: number; down: number; side: number };
type Spring = { x: number; v: number };

function spring(s: Spring, target: number, k: number, damping: number, dt: number) {
  const n = Math.ceil(dt / 0.016);
  for (let i = 0; i < n; i++) {
    s.v += (k * (target - s.x) - damping * s.v) * (dt / n);
    s.x += s.v * (dt / n);
  }
  return s.x;
}

function Scene({ drag }: { drag: MutableRefObject<Drag> }) {
  const size = useThree(s => s.size);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({
    t: { value: 0 }, aspect: { value: 2.57 }, burst: { value: 0 }, charge: { value: 0 },
    tilt: { value: 0.2 }, incl: { value: 0.09 }, warm: { value: 0 }, dim: { value: 0 },
    intro: { value: 0 }, ringR: { value: 0.5 }, energy: { value: 0 }, gap: { value: 0.03 },
  }), []);
  const still = useMemo(() => matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  const warm = useRef(Math.random() < 0.3 ? 1 : 0);
  const time = useRef(0);
  const dimmed = useRef(false);
  const tilt = useRef<Spring>({ x: 0.2, v: 0 });
  const incl = useRef<Spring>({ x: 0.09, v: 0 });
  const ring = useRef<Spring>({ x: 0.2, v: 0 });
  const gapS = useRef<Spring>({ x: 0.03, v: 0 });
  const wave = useRef({ e: 0, up: 0, side: 0, held: false });

  useFrame((state, delta) => {
    const u = mat.current!.uniforms, d = drag.current, dt = Math.min(delta, 0.1);
    time.current += dt;
    if (d.held) dimmed.current = d.down > 0.8;

    const roll = d.held ? 0.2 + d.side * 0.5 : 0.2 + state.pointer.x * 0.03;
    const pitch = d.held ? 0.09 + d.up * 0.28 - d.down * 0.07 : 0.09 + state.pointer.y * 0.02;
    u.tilt.value = spring(tilt.current, roll, 40, 7, dt);
    u.incl.value = spring(incl.current, pitch, 30, 6, dt);

    const heat = d.held && !dimmed.current ? Math.min(0.45 + d.up * 0.55, 1) : 0;
    u.charge.value = THREE.MathUtils.damp(u.charge.value, heat, d.held ? 2.5 : 0.9, dt);

    // faster dragging adds wave energy, which then decays
    const w = wave.current;
    const moved = d.held && w.held ? Math.hypot(d.up - w.up, d.side - w.side) : 0;
    const kick = w.held && !d.held ? 0.7 : 0; // wobble on release
    w.e = Math.min(1, w.e * Math.exp(-1.6 * dt) + moved * 0.9 + kick);
    w.up = d.up; w.side = d.side; w.held = d.held;
    u.energy.value = still ? 0 : w.e;

    // ring size and spacing
    const target = d.held ? 0.4 + d.up * 0.14 + d.side * 0.08 : 0.2;
    u.ringR.value = spring(ring.current, target, 55, 6, dt);
    u.gap.value = spring(gapS.current, d.held ? 0.07 + d.up * 0.08 : 0.03, 40, 7, dt);

    u.dim.value = THREE.MathUtils.damp(u.dim.value, dimmed.current ? 1 : 0, 2, dt);
    u.warm.value = warm.current;
    u.intro.value = still ? 1 : THREE.MathUtils.smoothstep(time.current, 0.3, 0.8);
    u.burst.value = still ? 0 : Math.exp(-Math.max(time.current - 0.8, 0) * 1.3);
    u.t.value = still ? 0 : time.current;
    u.aspect.value = size.width / size.height;
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} uniforms={uniforms} vertexShader={vert} fragmentShader={frag} transparent />
    </mesh>
  );
}

export default function BlackHole() {
  const drag = useRef<Drag>({ held: false, x: 0, y: 0, up: 0, down: 0, side: 0 });
  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { held: true, x: e.clientX, y: e.clientY, up: 0, down: 0, side: 0 };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d.held) return;
    d.up = THREE.MathUtils.clamp((d.y - e.clientY) / 120, 0, 1);
    d.down = THREE.MathUtils.clamp((e.clientY - d.y) / 100, 0, 1);
    d.side = THREE.MathUtils.clamp((e.clientX - d.x) / 200, -1, 1);
  };
  const release = () => { drag.current.held = false; };

  return (
    <div onPointerDown={down} onPointerMove={move} onPointerUp={release}
      onPointerCancel={release} onLostPointerCapture={release}
      className="mx-auto mt-8 aspect-[18/7] w-[min(100%,720px)] touch-none select-none sm:mt-[98px]"
      role="img" aria-label="Black hole. Hold and drag to change the view.">
      <Canvas dpr={[1, 1.5]} gl={{ alpha: true, premultipliedAlpha: false }}>
        <Scene drag={drag} />
      </Canvas>
    </div>
  );
}