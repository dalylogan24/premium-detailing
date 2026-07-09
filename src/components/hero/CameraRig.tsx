"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type Keyframe = {
  p: number;
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
};

// Orbit shots defined as angle/radius/height around the car (front faces +Z,
// angle 0 = straight on front, 90 = driver-side profile, 180 = rear).
function orbit(angleDeg: number, radius: number, height: number): [number, number, number] {
  const a = (angleDeg * Math.PI) / 180;
  return [Math.sin(a) * radius, height, Math.cos(a) * radius];
}

const TRACK: Keyframe[] = [
  // 00 — front hero, slightly off-axis for depth
  { p: 0.0, pos: orbit(8, 6.4, 0.62), look: [0, 0.15, 0], fov: 26 },
  // 01 — sweeping toward the side
  { p: 0.16, pos: orbit(58, 5.8, 0.95), look: [0, 0.25, 0], fov: 27 },
  // 02 — full side profile
  { p: 0.32, pos: orbit(92, 5.3, 0.85), look: [0, 0.3, -0.2], fov: 25 },
  // 03 — headlight / front-corner detail
  { p: 0.5, pos: orbit(38, 3.6, 0.5), look: [0.55, 0.35, 0.65], fov: 21 },
  // 04 — swinging around toward the rear
  { p: 0.68, pos: orbit(150, 5.2, 0.9), look: [0, 0.3, -0.3], fov: 27 },
  // 05 — rear beat, taillights glowing
  { p: 0.83, pos: orbit(180, 5.8, 0.78), look: [0, 0.28, 0], fov: 29 },
  // 06 — elegant closing three-quarter
  { p: 1.0, pos: orbit(228, 6.6, 1.05), look: [0, 0.3, 0], fov: 32 },
];

function smootherstep(t: number) {
  return t * t * t * (t * (t * 6 - 15) + 10);
}

function sample(t: number) {
  const clamped = Math.min(1, Math.max(0, t));
  let i = 0;
  while (i < TRACK.length - 2 && clamped > TRACK[i + 1].p) i++;
  const a = TRACK[i];
  const b = TRACK[i + 1];
  const span = b.p - a.p || 1;
  const u = smootherstep((clamped - a.p) / span);

  const pos = new THREE.Vector3(...a.pos).lerp(new THREE.Vector3(...b.pos), u);
  const look = new THREE.Vector3(...a.look).lerp(new THREE.Vector3(...b.look), u);
  const fov = THREE.MathUtils.lerp(a.fov, b.fov, u);
  return { pos, look, fov };
}

export default function CameraRig({
  progressRef,
}: {
  progressRef: React.RefObject<number>;
}) {
  const { camera } = useThree();
  const perspCamera = camera as THREE.PerspectiveCamera;
  const current = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3());
  const initialized = useRef(false);

  useFrame((_, delta) => {
    const p = progressRef.current ?? 0;
    const { pos, look, fov } = sample(p);

    if (!initialized.current) {
      current.current.copy(pos);
      currentLook.current.copy(look);
      initialized.current = true;
    }

    const lerpFactor = 1 - Math.pow(0.001, delta);
    current.current.lerp(pos, lerpFactor);
    currentLook.current.lerp(look, lerpFactor);

    perspCamera.position.copy(current.current);
    perspCamera.fov = THREE.MathUtils.lerp(perspCamera.fov, fov, lerpFactor);
    perspCamera.lookAt(currentLook.current);
    perspCamera.updateProjectionMatrix();
  });

  return null;
}
