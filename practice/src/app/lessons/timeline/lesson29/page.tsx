"use client";

import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";

const actions = ["play", "continue", "restart"];

export default function GSAPSwapCard() {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(
    () => {
      timelineRef.current = gsap.timeline({
        paused: true,
        defaults: { ease: "power2.out", duration: 1 },
      });
      const tl = timelineRef.current;
      tl.to(".card-img", {
        autoAlpha: 0,
        scale: 0.8,
      })
        .addPause()
        .call(() => {
          if (!imageRef.current) return;
          if (imageRef.current.src.includes("golf")) {
            imageRef.current.src = "/universe.jpg";
          } else {
            imageRef.current.src = "/golf.jpg";
          }
        })
        .to(".card-img", {
          autoAlpha: 1,
          scale: 1,
        });
    },
    { scope: container },
  );

  const changeTheAction = (action: string) => {
    if (!timelineRef.current) return;
    const t = timelineRef.current;
    if (action === "play") {
      t.play();
    } else if (action === "continue") {
      t.play();
    } else {
      t.restart();
    }
  };

  return (
    <div
      ref={container}
      className="h-screen w-full flex flex-col items-center justify-center"
    >
      <div className="h-full w-full flex flex-col items-center justify-center gap-10">
        <div className="flex gap-2">
          <div className="rounded-md flex flex-col overflow-hidden  gap-4 h-100 w-80 bg-zinc-900 border-zinc-700 border">
            <img
              src="/golf.jpg"
              alt="image"
              className="card-img w-full object-cover  h-60 rounded-md"
              ref={imageRef}
            />
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-2">
        {actions.map((item) => (
          <button
            key={item}
            onClick={() => changeTheAction(item)}
            className="w-20 h-16 bg-amber-700 rounded-md "
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}
