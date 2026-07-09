"use client";

import { useEffect, useMemo, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { applyCarMaterials } from "@/lib/carMaterials";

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
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const wheelsRef = useRef<THREE.Object3D[]>([]);
  const lastProgress = useRef(0);

  const cloned = useMemo(() => {
    const clone = scene.clone(true);
    applyCarMaterials(clone, { dirty });
    return clone;
  }, [scene, dirty]);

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

  useFrame((_, delta) => {
    if (!animate) return;
    idle.current += delta * 0.08;
    const p = progressRef.current ?? 0;
    const dProgress = p - lastProgress.current;
    lastProgress.current = p;

    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(idle.current) * 0.04 + p * 1.15;
      groupRef.current.position.y = Math.sin(idle.current * 1.3) * 0.012;
    }

    const spin = delta * 0.6 + dProgress * 18;
    wheelsRef.current.forEach((w) => {
      w.rotation.x -= spin;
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
