"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { CanvasFrame } from "./canvas-shell";


function HologramRing({ position, color }: { position: [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={2} floatIntensity={0.8}>
      <mesh ref={ref} position={position} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.02, 16, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.6} />
      </mesh>
    </Float>
  );
}

function HologramCore() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <Float speed={1.5} floatIntensity={1}>
      <mesh ref={ref}>
        <octahedronGeometry args={[0.35, 0]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#0e7490"
          emissiveIntensity={0.8}
          wireframe
          transparent
          opacity={0.85}
        />
      </mesh>
    </Float>
  );
}

function HologramScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 2, 2]} intensity={1} color="#22d3ee" />
      <HologramRing position={[-1.2, 0.3, 0]} color="#22d3ee" />
      <HologramRing position={[1.2, -0.2, 0]} color="#a855f7" />
      <HologramCore />
      <Float speed={2} floatIntensity={1.2}>
        <mesh position={[0, -0.8, 0]}>
          <coneGeometry args={[0.3, 0.6, 4]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#6b21a8"
            emissiveIntensity={0.5}
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>
      </Float>
    </>
  );
}

export function Holograms() {
  return (
    <CanvasFrame className="h-[200px] w-full">
      <Canvas camera={{ position: [0, 0, 4], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <Suspense fallback={null}>
          <HologramScene />
        </Suspense>
      </Canvas>
    </CanvasFrame>
  );
}
