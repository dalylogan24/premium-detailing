"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { applyCarMaterials } from "@/lib/carMaterials";
import { damp, dampAngle, MOTION } from "@/lib/motion";
import { useIsMobile } from "@/lib/useIsMobile";

const MODEL_PATH = "/models/ferrari.glb";

useGLTF.preload(MODEL_PATH);

type CarModelProps = {
  progressRef: React.RefObject<number>;
  dirty?: boolean;
  animate?: boolean;
};

const WHEEL_NAMES = ["wheel_fl", "wheel_fr", "wheel_rl", "wheel_rr"];

export default function CarModel({ progressRef, dirty = false, animate = true }: CarModelProps) {
  const { scene } = useGLTF(MODEL_PATH);
  const isMobile = useIsMobile();
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Object3D[]>([]);
  const lastProgress = useRef(0);

  const cloned = useMemo(() => {
    const clone = scene.clone(true);
    applyCarMaterials(clone, { dirty, cheap: isMobile });
    return clone;
  }, [scene, dirty, isMobile]);

  useEffect(() => {
    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const scale = 2.35 / maxDim;

    if (innerRef.current) {
      // model's front faces -Z; flip so it faces +Z to match the camera track.
      // Since rotation is applied before translation, the recentering offset
      // must use the rotated center (Ry(180): x,z negate) rather than the raw one.
      innerRef.current.rotation.y = Math.PI;
      innerRef.current.scale.setScalar(scale);
      innerRef.current.position.set(
        center.x * scale,
        -center.y * scale + (size.y * scale) / 2,
        center.z * scale
      );
    }

    wheelsRef.current = WHEEL_NAMES.map((n) => cloned.getObjectByName(n)).filter(
      (o): o is THREE.Object3D => !!o
    );
  }, [cloned]);

  const idle = useRef(0);
  const smoothProgress = useRef(0);

  useFrame((_, rawDelta) => {
    if (!animate) return;
    // clamp so a stalled/hitched frame can't cause a visible snap
    const delta = Math.min(rawDelta, 1 / 30);
    idle.current += delta * 0.08;

    // same damping rate/formula as the camera's scroll smoothing, so the
    // car and the camera shooting it always move with matching weight.
    smoothProgress.current = damp(
      smoothProgress.current,
      progressRef.current ?? 0,
      MOTION.scrollSmoothRate,
      delta
    );
    const dProgress = smoothProgress.current - lastProgress.current;
    lastProgress.current = smoothProgress.current;

    if (groupRef.current) {
      const targetRotationY = Math.sin(idle.current) * 0.04 + smoothProgress.current * 1.15;
      groupRef.current.rotation.y = dampAngle(
        groupRef.current.rotation.y,
        targetRotationY,
        MOTION.carRotationRate,
        delta
      );
      groupRef.current.position.y = Math.sin(idle.current * 1.3) * 0.012;
    }

    const targetSpin = delta * 0.6 + dProgress * 18;
    wheelsRef.current.forEach((w) => {
      w.rotation.x -= targetSpin;
    });
  });

  return (
    <group ref={groupRef}>
      <group ref={innerRef}>
        <primitive object={cloned} />
      </group>
    </group>
  );
}
