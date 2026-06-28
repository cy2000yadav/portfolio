"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Torus } from "@react-three/drei";
import * as THREE from "three";

function Ring({
  radius,
  tube,
  color,
  speed,
  axis,
}: {
  radius: number;
  tube: number;
  color: string;
  speed: number;
  axis: "x" | "y" | "z";
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation[axis] += delta * speed;
  });
  return (
    <Torus ref={ref} args={[radius, tube, 16, 100]} rotation={[Math.PI / 2.4, 0, 0]}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.1}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.85}
      />
    </Torus>
  );
}

function EnergyParticles({ count = 600 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 1.8 + Math.random() * 1.4;
      const a = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.6;
      p[i * 3] = Math.cos(a) * r;
      p[i * 3 + 1] = y;
      p[i * 3 + 2] = Math.sin(a) * r;
    }
    return p;
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.25;
      ref.current.position.y = Math.sin(state.clock.elapsedTime) * 0.08;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#2de2ff"
        transparent
        opacity={0.8}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (group.current) {
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.12;
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });
  return (
    <group ref={group}>
      <Ring radius={2.1} tube={0.012} color="#2de2ff" speed={0.5} axis="z" />
      <Ring radius={2.4} tube={0.01} color="#9b5cff" speed={-0.35} axis="y" />
      <Ring radius={2.75} tube={0.008} color="#2f6bff" speed={0.25} axis="x" />
      <EnergyParticles />
    </group>
  );
}

export default function ProfileHologram() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 50 }}
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 4]} intensity={1.6} color="#2de2ff" />
      <pointLight position={[-3, -2, 3]} intensity={1.2} color="#9b5cff" />
      <Scene />
    </Canvas>
  );
}
