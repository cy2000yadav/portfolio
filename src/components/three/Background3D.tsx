"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Icosahedron, TorusKnot } from "@react-three/drei";
import * as THREE from "three";

/* ---------------- Galaxy of points ---------------- */
function Galaxy({ count = 6000 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const arms = 3;
    const radiusMax = 14;

    const cyan = new THREE.Color("#2de2ff");
    const purple = new THREE.Color("#9b5cff");
    const electric = new THREE.Color("#2f6bff");

    for (let i = 0; i < count; i++) {
      const radius = Math.pow(Math.random(), 0.7) * radiusMax;
      const branch = ((i % arms) / arms) * Math.PI * 2;
      const spin = radius * 0.35;
      const scatter = (Math.pow(Math.random(), 3) - 0.5) * (radius * 0.18 + 0.4);

      const angle = branch + spin;
      pos[i * 3] = Math.cos(angle) * radius + scatter;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 1.6 + scatter * 0.4;
      pos[i * 3 + 2] = Math.sin(angle) * radius + scatter;

      const mixed = cyan
        .clone()
        .lerp(purple, radius / radiusMax)
        .lerp(electric, Math.random() * 0.3);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.04;
      const t = state.clock.elapsedTime;
      ref.current.rotation.x = Math.sin(t * 0.1) * 0.08;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.9}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ---------------- Distant starfield ---------------- */
function Stars({ count = 1400 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 30 + Math.random() * 30;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      p[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      p[i * 3 + 2] = r * Math.cos(phi);
    }
    return p;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.01;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} color="#9fc6ff" transparent opacity={0.6} depthWrite={false} />
    </points>
  );
}

/* ---------------- Floating wireframe polyhedra ---------------- */
function FloatingGeo() {
  return (
    <group>
      <Float speed={1.4} rotationIntensity={1.2} floatIntensity={1.6}>
        <Icosahedron args={[1.1, 0]} position={[-6, 2.4, -3]}>
          <meshBasicMaterial color="#2de2ff" wireframe transparent opacity={0.35} />
        </Icosahedron>
      </Float>
      <Float speed={1} rotationIntensity={1.6} floatIntensity={2}>
        <TorusKnot args={[0.7, 0.22, 120, 16]} position={[6.2, -1.8, -2]}>
          <meshBasicMaterial color="#9b5cff" wireframe transparent opacity={0.3} />
        </TorusKnot>
      </Float>
      <Float speed={1.8} rotationIntensity={1} floatIntensity={1.4}>
        <Icosahedron args={[0.7, 1]} position={[5, 3, -4]}>
          <meshBasicMaterial color="#2f6bff" wireframe transparent opacity={0.4} />
        </Icosahedron>
      </Float>
    </group>
  );
}

/* ---------------- Mouse parallax rig ---------------- */
function Rig() {
  const { camera, pointer } = useThree();
  useFrame(() => {
    camera.position.x += (pointer.x * 1.6 - camera.position.x) * 0.03;
    camera.position.y += (pointer.y * 1.0 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 11], fov: 60 }}
        dpr={[1, 1.6]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <color attach="background" args={["#03040a"]} />
        <fog attach="fog" args={["#03040a", 12, 30]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#2de2ff" />
        <Galaxy />
        <Stars />
        <FloatingGeo />
        <Rig />
      </Canvas>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/40 via-transparent to-bg" />
    </div>
  );
}
