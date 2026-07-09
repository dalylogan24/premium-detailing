"use client";

import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Sparkles,
} from "@react-three/drei";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import * as THREE from "three";
import CarModel from "./CarModel";
import CameraRig from "./CameraRig";
import { useIsMobile } from "@/lib/useIsMobile";

export default function Scene({
  progressRef,
}: {
  progressRef: React.RefObject<number>;
}) {
  const keyLight = useRef(null);
  const isMobile = useIsMobile();

  return (
    <Canvas
      shadows={!isMobile}
      dpr={isMobile ? [1, 1.5] : [1, 1.6]}
      gl={{
        antialias: !isMobile,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 0.72,
      }}
      camera={{ fov: 32, near: 0.1, far: 50, position: [0, 0.6, 4.4] }}
    >
      <color attach="background" args={["#08080a"]} />
      <fog attach="fog" args={["#08080a", 6, 15]} />

      {/* soft three-point studio rig: warm key, cool neutral fill, subtle rim */}
      <ambientLight intensity={0.1} />
      <directionalLight
        ref={keyLight}
        position={[3, 4, 2]}
        intensity={0.5}
        color="#f2e9d8"
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-radius={isMobile ? 2 : 4}
      />
      <directionalLight position={[-3, 1.2, 3]} intensity={0.18} color="#dbe4f5" />
      <directionalLight position={[-2.5, 3.5, -4.5]} intensity={0.32} color="#b9c8ff" />
      <pointLight position={[0, 1, -2.5]} intensity={0.3} color="#d8bd85" distance={8} decay={2} />

      <Suspense fallback={null}>
        <Environment preset="studio" environmentIntensity={0.18} />
        <CarModel progressRef={progressRef} />
        <ContactShadows
          position={[0, -0.02, 0]}
          opacity={0.65}
          scale={9}
          blur={2.4}
          far={2}
          resolution={isMobile ? 256 : 512}
          color="#000000"
        />
        <Sparkles
          count={isMobile ? 24 : 60}
          scale={[6, 2.5, 6]}
          size={1.4}
          speed={0.18}
          color="#d8bd85"
          opacity={0.35}
        />
      </Suspense>

      <CameraRig progressRef={progressRef} />

      <EffectComposer multisampling={0}>
        <Bloom
          intensity={0.11}
          luminanceThreshold={0.97}
          luminanceSmoothing={0.12}
        />
        <Vignette eskil={false} offset={0.25} darkness={0.75} />
        {!isMobile && <Noise opacity={0.015} />}
      </EffectComposer>
    </Canvas>
  );
}
