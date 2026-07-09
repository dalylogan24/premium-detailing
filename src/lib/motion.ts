import * as THREE from "three";

/**
 * Frame-rate independent exponential damping factor. Using an exponential
 * decay (rather than a fixed per-frame lerp like `0.1`) means the motion
 * settles at the same real-world speed whether the browser is running at
 * 30fps, 60fps or 144fps — this is what keeps camera/object motion from
 * feeling like it's skipping steps on slower frames.
 *
 * `rate` is roughly "1 / time-constant in seconds" — higher rate = snappier,
 * lower rate = heavier / more inertia.
 */
export function dampFactor(rate: number, delta: number) {
  return 1 - Math.exp(-rate * delta);
}

export function damp(current: number, target: number, rate: number, delta: number) {
  return current + (target - current) * dampFactor(rate, delta);
}

export function dampAngle(current: number, target: number, rate: number, delta: number) {
  let diff = (target - current) % (Math.PI * 2);
  if (diff > Math.PI) diff -= Math.PI * 2;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * dampFactor(rate, delta);
}

export function dampVector3(
  current: THREE.Vector3,
  target: THREE.Vector3,
  rate: number,
  delta: number
) {
  current.lerp(target, dampFactor(rate, delta));
}

/** Shared tuning so the camera "dolly" and the car it's shooting move with
 * matching weight — mismatched damping between the two is what reads as
 * "robotic" even when each individually looks smooth. */
export const MOTION = {
  scrollSmoothRate: 5.5,
  cameraPosRate: 2.4,
  cameraLookRate: 3.8,
  cameraFovRate: 4.5,
  carRotationRate: 2.4,
  wheelSpinRate: 6,
};
