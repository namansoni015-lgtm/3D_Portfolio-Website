"use client";

import {
  Float,
  MeshDistortMaterial,
  Sparkles,
  Sphere,
  Stars,
} from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import * as THREE from "three";
import { CanvasFrame } from "./canvas-shell";


function CameraRig() {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state) => {
    const px = state.pointer.x * 0.65;
    const py = state.pointer.y * 0.35;
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, px, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, py, 0.04);
    camera.lookAt(target.current);
  });

  return null;
}

function CoreOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.12;
      meshRef.current.rotation.x = Math.sin(t * 0.25) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.35;
      ringRef.current.rotation.x = Math.PI / 2 + Math.sin(t * 0.2) * 0.1;
    }
  });

  return (
    <group>
      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={1.4}>
        <Sphere ref={meshRef} args={[1.15, 128, 128]} scale={1.55}>
          <MeshDistortMaterial
            color="#0e7490"
            attach="material"
            distort={0.42}
            speed={1.8}
            roughness={0.05}
            metalness={0.95}
            emissive="#22d3ee"
            emissiveIntensity={0.55}
          />
        </Sphere>
      </Float>
      <mesh ref={ringRef} scale={2.1}>
        <torusGeometry args={[1.05, 0.012, 16, 128]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.45} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} scale={2.35}>
        <torusGeometry args={[1.12, 0.006, 8, 128]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

function FloatingGeometry() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.06;
  });

  return (
    <group ref={groupRef}>
      <Float speed={2.5} floatIntensity={1.8}>
        <mesh position={[2.8, 0.8, -0.8]} rotation={[0.5, 0.8, 0.2]}>
          <octahedronGeometry args={[0.45, 0]} />
          <meshPhysicalMaterial
            color="#a855f7"
            emissive="#6b21a8"
            emissiveIntensity={0.7}
            wireframe
            transparent
            opacity={0.75}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>
      <Float speed={2} floatIntensity={1.4}>
        <mesh position={[-2.4, -0.3, 0.6]} rotation={[0.3, 0.5, 0]}>
          <icosahedronGeometry args={[0.38, 0]} />
          <meshPhysicalMaterial
            color="#22d3ee"
            emissive="#0891b2"
            emissiveIntensity={0.6}
            wireframe
            roughness={0.15}
            metalness={0.85}
          />
        </mesh>
      </Float>
      <Float speed={1.6} floatIntensity={1.2}>
        <mesh position={[2, -1.4, 1.2]}>
          <torusKnotGeometry args={[0.22, 0.06, 128, 16]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.5}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>
      </Float>
      <Float speed={2.2} floatIntensity={1.6}>
        <mesh position={[-1.8, 1.6, -0.4]}>
          <dodecahedronGeometry args={[0.32, 0]} />
          <meshPhysicalMaterial
            color="#c084fc"
            emissive="#7c3aed"
            emissiveIntensity={0.55}
            transparent
            opacity={0.65}
            metalness={0.7}
            roughness={0.15}
          />
        </mesh>
      </Float>
    </group>
  );
}

function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <hemisphereLight
        args={["#22d3ee", "#0f0a1a", 0.35]}
        position={[0, 10, 0]}
      />
      <pointLight position={[6, 4, 6]} intensity={2.2} color="#22d3ee" decay={2} />
      <pointLight position={[-5, -2, 4]} intensity={1.6} color="#a855f7" decay={2} />
      <pointLight position={[0, -4, 2]} intensity={0.8} color="#38bdf8" decay={2} />
      <spotLight
        position={[0, 8, 4]}
        angle={0.35}
        penumbra={0.9}
        intensity={1.4}
        color="#e0f2fe"
        castShadow={false}
      />
      <directionalLight position={[-4, 6, 2]} intensity={0.5} color="#c4b5fd" />
    </>
  );
}

function HeroSceneContent() {
  return (
    <>
      <fog attach="fog" args={["#020206", 4, 14]} />
      <SceneLights />
      <Stars
        radius={60}
        depth={40}
        count={2500}
        factor={3.5}
        saturation={0}
        fade
        speed={0.6}
      />
      <Sparkles
        count={120}
        scale={[10, 6, 8]}
        size={2.5}
        speed={0.25}
        opacity={0.4}
        color="#22d3ee"
      />
      <CoreOrb />
      <FloatingGeometry />
      <CameraRig />
    </>
  );
}

export function HeroScene() {
  return (
    <CanvasFrame className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 42 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.25,
        }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <HeroSceneContent />
        </Suspense>
      </Canvas>
    </CanvasFrame>
  );
}
