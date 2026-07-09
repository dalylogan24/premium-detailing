"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { damp, dampVector3, MOTION } from "@/lib/motion";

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

  // smoothed scalar scroll progress — removes any raw scroll-event noise
  // *before* it ever reaches a transform.
  const smoothProgress = useRef(0);

  // the camera's actual, physically-damped position/look — this is the
  // "dolly" that eases toward wherever the smoothed progress points it.
  const current = useRef(new THREE.Vector3());
  const currentLook = useRef(new THREE.Vector3());
  const initialized = useRef(false);

  const clock = useRef(0);
  const renderPos = useRef(new THREE.Vector3());

  useFrame((_, rawDelta) => {
    // clamp delta so a tabbed-out/hitched frame can't cause a big snap
    const delta = Math.min(rawDelta, 1 / 30);
    clock.current += delta;

    smoothProgress.current = damp(
      smoothProgress.current,
      progressRef.current ?? 0,
      MOTION.scrollSmoothRate,
      delta
    );

    const { pos, look, fov } = sample(smoothProgress.current);

    if (!initialized.current) {
      current.current.copy(pos);
      currentLook.current.copy(look);
      perspCamera.fov = fov;
      initialized.current = true;
    }

    dampVector3(current.current, pos, MOTION.cameraPosRate, delta);
    dampVector3(currentLook.current, look, MOTION.cameraLookRate, delta);
    perspCamera.fov = damp(perspCamera.fov, fov, MOTION.cameraFovRate, delta);

    // subtle handheld-cinema-dolly float — tiny, slow, and per-axis so it
    // never reads as a mechanical bob. Present at all times, scroll or not.
    const t = clock.current;
    renderPos.current.set(
      current.current.x + Math.sin(t * 0.21) * 0.012,
      current.current.y + Math.sin(t * 0.17 + 1.3) * 0.01,
      current.current.z + Math.cos(t * 0.15 + 0.6) * 0.012
    );

    perspCamera.position.copy(renderPos.current);
    perspCamera.lookAt(currentLook.current);
    perspCamera.updateProjectionMatrix();
  });

  return null;
}
