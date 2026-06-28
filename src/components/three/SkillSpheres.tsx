"use client";

import { useMemo, useRef, useState } from "react";
import { Canvas, useFrame, ThreeEvent } from "@react-three/fiber";
import { Float, Html, MeshDistortMaterial, Icosahedron } from "@react-three/drei";
import * as THREE from "three";
import { SKILLS, Skill } from "@/lib/data";

const GROUP_COLOR: Record<Skill["group"], string> = {
  "Data & BI": "#2de2ff",
  "AI & ML": "#9b5cff",
  "Cloud & Dev": "#2f6bff",
  Languages: "#5ef0c8",
};

function fibonacciSphere(samples: number, radius: number) {
  const pts: [number, number, number][] = [];
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    pts.push([Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius]);
  }
  return pts;
}

function SkillNode({
  skill,
  position,
  onHover,
}: {
  skill: Skill;
  position: [number, number, number];
  onHover: (s: Skill | null) => void;
}) {
  const ref = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const color = GROUP_COLOR[skill.group];

  useFrame((_, delta) => {
    if (!ref.current) return;
    const target = hovered ? 1.45 : 1;
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.15);
    ref.current.rotation.y += delta * (hovered ? 1.4 : 0.3);
  });

  const enter = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    onHover(skill);
    document.body.style.cursor = "none";
  };
  const leave = () => {
    setHovered(false);
    onHover(null);
  };

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
      <group
        ref={ref}
        position={position}
        onPointerOver={enter}
        onPointerOut={leave}
      >
        <Icosahedron args={[0.42, 4]}>
          <MeshDistortMaterial
            color={color}
            emissive={color}
            emissiveIntensity={hovered ? 1.4 : 0.5}
            roughness={0.15}
            metalness={0.6}
            distort={hovered ? 0.45 : 0.25}
            speed={2}
            transparent
            opacity={0.92}
          />
        </Icosahedron>
        {/* glow halo */}
        <Icosahedron args={[0.55, 2]}>
          <meshBasicMaterial
            color={color}
            transparent
            opacity={hovered ? 0.18 : 0.07}
            side={THREE.BackSide}
          />
        </Icosahedron>

        <Html center distanceFactor={9} position={[0, 0.85, 0]} zIndexRange={[20, 0]}>
          <div
            className={`pointer-events-none select-none whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition-all duration-300 ${
              hovered
                ? "glass text-white scale-110"
                : "text-white/70 bg-black/20"
            }`}
            style={{ boxShadow: hovered ? `0 0 22px ${color}` : "none" }}
          >
            {skill.name}
          </div>
        </Html>
      </group>
    </Float>
  );
}

function Cloud({ onHover }: { onHover: (s: Skill | null) => void }) {
  const group = useRef<THREE.Group>(null);
  const positions = useMemo(() => fibonacciSphere(SKILLS.length, 3.1), []);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.08;
  });

  return (
    <group ref={group}>
      {SKILLS.map((s, i) => (
        <SkillNode key={s.name} skill={s} position={positions[i]} onHover={onHover} />
      ))}
    </group>
  );
}

export default function SkillSpheres() {
  const [active, setActive] = useState<Skill | null>(null);

  return (
    <div className="relative h-[560px] w-full sm:h-[640px]">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 50 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <pointLight position={[5, 5, 5]} intensity={1.4} color="#2de2ff" />
        <pointLight position={[-5, -3, 2]} intensity={1} color="#9b5cff" />
        <Cloud onHover={setActive} />
      </Canvas>

      {/* HUD detail panel */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 w-[min(92vw,420px)] -translate-x-1/2">
        <div
          className={`glass holo-border rounded-2xl p-5 text-center transition-all duration-300 ${
            active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
          }`}
        >
          <div className="flex items-center justify-center gap-3">
            <span className="text-lg font-semibold">{active?.name ?? "—"}</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] tracking-widest text-cyan">
              {active?.level ?? ""}
            </span>
          </div>
          <p className="mt-2 text-sm text-muted">
            {active?.desc ?? "Hover a node to inspect the skill."}
          </p>
        </div>
      </div>
    </div>
  );
}
