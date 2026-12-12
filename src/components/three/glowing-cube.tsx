"use client";

import { Environment } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { CanvasFrame, transparentCanvasProps } from "@/components/three/canvas-shell";


function InteractiveCube() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.28;
    meshRef.current.rotation.y = t * 0.38;
    const scale = hovered ? 1.12 : 1;
    meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.08);
  });

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshPhysicalMaterial
        color={hovered ? "#a855f7" : "#0891b2"}
        emissive={hovered ? "#6b21a8" : "#0e7490"}
        emissiveIntensity={hovered ? 0.9 : 0.55}
        metalness={0.95}
        roughness={0.05}
        transparent
        opacity={0.92}
      />
    </mesh>
  );
}

function CubeEdges() {
  const ref = useRef<THREE.LineSegments>(null);

  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.elapsedTime;
      ref.current.rotation.x = t * 0.22;
      ref.current.rotation.y = t * 0.32;
    }
  });

  return (
    <lineSegments ref={ref} scale={1.58}>
      <edgesGeometry args={[new THREE.BoxGeometry(1.5, 1.5, 1.5)]} />
      <lineBasicMaterial color="#22d3ee" transparent opacity={0.55} />
    </lineSegments>
  );
}

export function GlowingCube() {
  return (
    <CanvasFrame className="h-full min-h-[180px] w-full cursor-grab active:cursor-grabbing">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 48 }}
        dpr={[1, 1.5]}
        {...transparentCanvasProps}
      >
        <ambientLight intensity={0.15} />
        <pointLight position={[3, 3, 3]} intensity={1.6} color="#22d3ee" decay={2} />
        <pointLight position={[-2, -1, 2]} intensity={1} color="#a855f7" decay={2} />
        <Suspense fallback={null}>
          <Environment preset="night" environmentIntensity={0.2} />
          <InteractiveCube />
          <CubeEdges />
        </Suspense>
      </Canvas>
    </CanvasFrame>
  );
}
