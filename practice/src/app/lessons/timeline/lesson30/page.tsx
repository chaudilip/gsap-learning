"use client";

import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";
import { Menu, X } from "lucide-react";

const menuItems = ["Home", "About", "Work", "Career", "Services"];

export default function GSAPReverseTimeLine() {
  const container = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      timelineRef.current = gsap.timeline({
        paused: true,
        defaults: {
          duration: 0.5,
          ease: "power2.out",
        },
      });
      const tl = timelineRef.current;
      tl.fromTo(
        ".overlay",
        {
          autoAlpha: 0,
          yPercent: -100,
        },
        {
          autoAlpha: 1,
          yPercent: 0,
          ease: "power3.out",
          duration: 0.6,
        },
      ).fromTo(
        ".menu-link",
        {
          autoAlpha: 0,
          y: 40,
        },
        {
          autoAlpha: 1,
          y: 0,
          stagger: 0.08,
        },
        "-=0.3",
      );

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key !== "Escape") return;
        const isClosed = tl.reversed() || tl.progress() === 0;
        if (!isClosed) tl.timeScale(2).reverse();
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.removeEventListener("keydown", onKeyDown);
      };
    },
    { scope: container },
  );

  const handleOnClick = () => {
    const tl = timelineRef.current;

    if (!tl) return;

    const isClosed = tl.reversed() || tl.progress() === 0;
    if (isClosed) {
      tl.timeScale(1).play();
    } else {
      tl.timeScale(2).reverse();
    }
  };

  return (
    <div className="h-full w-full flex relative" ref={container}>
      <div className="overlay inset-0 invisible w-full h-full fixed z-10 bg-orange-900">
        <button
          onClick={handleOnClick}
          className="flex items-center cursor-pointer justify-end w-full absolute right-10 top-10"
        >
          <X size={56} />
        </button>
        <div className="flex items-center justify-center h-full w-full">
          <ul className="flex items-start justify-between gap-2 flex-col w-full">
            {menuItems.map((item) => (
              <li
                key={item}
                className="menu-link text-[56px] invisible border-b border-zinc-500 w-full"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="menus flex w-full p-4 justify-between bg-orange-600 m-2 rounded-md">
        <span className="text-xl font-bold text-zinc-100 italic">ABC</span>
        <button
          aria-label="menu-button"
          className="flex cursor-pointer"
          onClick={handleOnClick}
        >
          <Menu color="white" />
        </button>
      </div>
    </div>
  );
}
