"use client";

import React, { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";

export default function useFps(
  container: React.RefObject<HTMLDivElement | null>,
  fpsRef: React.RefObject<HTMLSpanElement | null>,
  frameRef: React.RefObject<HTMLSpanElement | null>,
) {
  const tickRef = useRef<
    ((time: number, delta: number, frame: number) => void) | null
  >(null);
  const runningRef = useRef(false);
  const { contextSafe } = useGSAP(
    () => {
      let fps = 60;
      let frames = 0;
      const tick = (time: number, deltaTime: number, frame: number) => {
        if (!fpsRef.current || !frameRef.current) return;
        if (deltaTime > 100) return;
        fps += (1000 / deltaTime - fps) * 0.1;
        frames++;
        fpsRef.current.textContent = String(Math.round(fps));
        frameRef.current.textContent = String(frames);
      };
      tickRef.current = tick;
      gsap.ticker.add(tick);
      runningRef.current = true;
      return () => gsap.ticker.remove(tick);
    },
    { scope: container },
  );
  const start = contextSafe(() => {
    if (runningRef.current || !tickRef.current) {
      return;
    }
    gsap.ticker.add(tickRef.current);
    runningRef.current = true;
  });
  const stop = contextSafe(() => {
    if (!runningRef.current || !tickRef.current) return;
    gsap.ticker.remove(tickRef.current);
    runningRef.current = false;
  });
  return { start, stop };
}
