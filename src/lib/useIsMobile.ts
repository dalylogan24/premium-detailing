"use client";

import { useEffect, useState } from "react";

/** True for small screens or coarse-pointer (touch) devices — used to scale
 * back 3D render cost (shadows, transmission, effect count) on hardware that
 * can't afford the full desktop pipeline. */
export function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 768px), (pointer: coarse)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isMobile;
}
