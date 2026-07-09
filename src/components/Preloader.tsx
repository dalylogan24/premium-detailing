"use client";

import { useEffect, useState } from "react";
import { useProgress } from "@react-three/drei";

export default function Preloader() {
  const { progress, active } = useProgress();
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const minTime = setTimeout(() => setReady(true), 900);
    return () => clearTimeout(minTime);
  }, []);

  useEffect(() => {
    if (ready && !active && progress >= 100) {
      const t = setTimeout(() => setHidden(true), 250);
      return () => clearTimeout(t);
    }
  }, [ready, active, progress]);

  if (hidden) return null;

  const isDone = ready && !active && progress >= 100;

  return (
    <div
      className={`fixed inset-0 z-[500] flex flex-col items-center justify-center bg-obsidian-1 transition-opacity duration-700 ease-out ${
        isDone ? "opacity-0" : "opacity-100"
      }`}
      style={{ pointerEvents: isDone ? "none" : "auto" }}
    >
      <p className="font-display text-2xl tracking-[0.35em] text-ivory">OBSIDIAN</p>
      <div className="mt-8 h-px w-40 overflow-hidden bg-line">
        <div
          className="h-full bg-gold-1 transition-[width] duration-300 ease-out"
          style={{ width: `${Math.min(100, Math.round(progress))}%` }}
        />
      </div>
      <p className="mt-4 text-[10px] tracking-[0.3em] text-ivory-dim uppercase">
        Entering the atelier
      </p>
    </div>
  );
}
