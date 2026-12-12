"use client";

import { Environment } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import { CanvasFrame, transparentCanvasProps } from "@/components/three/canvas-shell";


function TechSphereMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  const particles = useMemo(() => {
    const count = 500;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.sqrt(count * Math.PI) * phi;
      const r = 1.8;
      positions[i * 3] = r * Math.cos(theta) * Math.sin(phi);
      positions[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.rotation.x = Math.sin(t * 0.12) * 0.08;
    }
    if (innerRef.current) {
      innerRef.current.rotation.y = -t * 0.18;
    }
  });

  return (
    <group ref={groupRef}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.03}
          color="#22d3ee"
          transparent
          opacity={0.85}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
      <mesh ref={innerRef}>
        <icosahedronGeometry args={[1.2, 2]} />
        <meshPhysicalMaterial
          color="#0c1222"
          wireframe
          transparent
          opacity={0.2}
          emissive="#22d3ee"
          emissiveIntensity={0.15}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.88, 48, 48]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.08} />
      </mesh>
    </group>
  );
}

export function TechSphere() {
  return (
    <CanvasFrame className="h-full min-h-[260px] w-full md:min-h-[300px]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 48 }}
        dpr={[1, 1.5]}
        {...transparentCanvasProps}
      >
        <ambientLight intensity={0.12} />
        <pointLight position={[4, 3, 4]} intensity={1.8} color="#22d3ee" decay={2} />
        <pointLight position={[-4, -2, 3]} intensity={1.2} color="#a855f7" decay={2} />
        <Suspense fallback={null}>
          <Environment preset="night" environmentIntensity={0.25} />
          <TechSphereMesh />
        </Suspense>
      </Canvas>
    </CanvasFrame>
  );
}
