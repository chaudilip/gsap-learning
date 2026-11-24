"use client";

import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";

const actions = ["play", "pause", "reverse"];

export default function GSAPScrubber() {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline>(null);
  const rangeRef = useRef<HTMLInputElement>(null);
  const msRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      timelineRef.current = gsap.timeline({
        onUpdate: () => {
          const tl = timelineRef.current;
          if (!tl || !rangeRef.current || !msRef.current) return;
          rangeRef.current.value = String(tl.progress() * 100);
          msRef.current.textContent = `${tl.time().toFixed(1)} / ${tl.duration().toFixed(1)}s`;
        },
        paused: true,
        defaults: { ease: "power2.out", duration: 1 },
      });
      const tl = timelineRef.current;

      tl.fromTo(
        ".card-img",
        {
          scale: 1.2,
        },
        {
          scale: 1,
          autoAlpha: 1,
        },
      )
        .fromTo(
          ".card-title",
          {
            y: 30,
          },
          {
            y: 0,
            autoAlpha: 1,
          },
        )
        .fromTo(
          ".card-sub",
          {
            y: 30,
          },
          {
            y: 0,
            autoAlpha: 1,
          },
          "-=0.4",
        )
        .fromTo(
          ".card-badge",
          {
            scale: 0,
          },
          {
            scale: 1,
            autoAlpha: 1,
            ease: "back.out",
          },
        )
        .fromTo(
          ".card-btn",
          {
            y: 20,
          },
          {
            y: 0,
            autoAlpha: 1,
          },
        );
    },
    { scope: container },
  );

  const inputHanlder = (e: React.ChangeEvent<HTMLInputElement>) => {
    const tl = timelineRef.current;
    if (!tl) return;
    tl.pause();
    tl.progress(Number(e.currentTarget.value) / 100);
  };

  const changeTheAction = (action: string) => {
    if (!timelineRef.current) return;
    const t = timelineRef.current;
    if (action === "play") {
      t.play();
    } else if (action === "reverse") {
      t.reverse();
    } else if (action === "pause") {
      t.pause();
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
              className="card-img w-full object-cover invisible h-60 rounded-md"
            />
            <div className="p-4 text-pink-200">
              <h2 className="card-title invisible">Headlines</h2>
              <p className="card-sub invisible">Subtitle lines lorem random</p>
              <div className="card-badge invisible bg-yellow-900 text-yellow-300">
                10% off
              </div>
              <button className="card-btn w-full h-16 bg-blue-400 rounded-md p-2 invisible">
                Hover over
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <input
            type="range"
            min={0}
            max={100}
            ref={rangeRef}
            defaultValue={0}
            onInput={(e) => inputHanlder(e)}
          />
          <span ref={msRef}>0.0 / 0.0s</span>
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
