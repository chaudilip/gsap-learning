"use client";
import { useRef, useState } from "react";
import { useGSAP, gsap } from "@/lib/gsap";
import useFps from "./useFps";

export default function GSAPTicker() {
  const container = useRef<HTMLDivElement>(null);
  const fpsRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<HTMLSpanElement>(null);
  const [isPause, setIsPause] = useState<boolean>(false);
  const { start, stop } = useFps(container, fpsRef, frameRef);
  const handleClick = () => {
    isPause ? start() : stop();
    setIsPause((prev) => !prev);
  };
  useGSAP(
    () => {
      gsap.to(".box", {
        stagger: 0.15,
        rotate: 360,
        repeat: -1,
        duration: 2,
        ease: "none",
      });
    },
    { scope: container },
  );

  return (
    <div className="min-h-screen w-full" ref={container}>
      <div className="fixed top-10 right-10 font-mono text-sm bg-black text-lime-300 p-3 rounded">
        <div>
          FPS: <span ref={fpsRef}>0</span>
        </div>
        <div>
          Frame: <span ref={frameRef}>0</span>
        </div>
      </div>
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2">
        <button onClick={handleClick}>
          {isPause ? "Resume Loop" : "Pause Loop"}
        </button>
      </div>
      <div className="h-screen gap-6 w-full flex items-center justify-center">
        <div className="h-40 w-40 box bg-amber-400 rounded-md"></div>
        <div className="h-40 w-40 box bg-blue-400 rounded-md"></div>
        <div className="h-40 w-40 box bg-red-400 rounded-md"></div>
        <div className="h-40 w-40 box bg-pink-400 rounded-md"></div>
      </div>
    </div>
  );
}
