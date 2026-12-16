"use client";

import React from "react";
import { useGSAP, gsap } from "@/lib/gsap";

export default function useCursor(
  container: React.RefObject<HTMLDivElement | null>,
) {
  useGSAP(
    () => {
      gsap.set(".cursor", {
        xPercent: -50,
        yPercent: -50,
      });

      const mouse = { x: 0, y: 0 };
      const pos = { x: 0, y: 0 };
      const speed = 0.15;
      const xSet = gsap.quickSetter(".cursor", "x", "px");
      const ySet = gsap.quickSetter(".cursor", "y", "px");
      const onMove = (e: MouseEvent) => {
        //fixed
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        // garbadge created  60 or 1000 times per second
        // gsap.to(".cursor", {
        // x: e.clientX,
        // y: e.clientY,
        // duration: 0.3,
        // });
      };
      const tick = () => {
        pos.x += (mouse.x - pos.x) * speed;
        pos.y += (mouse.y - pos.y) * speed;
        xSet(pos.x);
        ySet(pos.y);
      };
      const scaleXTo = gsap.quickTo(".cursor", "scaleX", {
        duration: 0.4,
        ease: "power3",
      });
      const scaleYTo = gsap.quickTo(".cursor", "scaleY", {
        duration: 0.4,
        ease: "power3",
      });

      const onOver = (e: MouseEvent) => {
        const link = (e.target as HTMLElement).closest("a");
        if (link) {
          scaleXTo(2);
          scaleYTo(2);
        }
      };

      const onOut = (e: MouseEvent) => {
        const link = (e.target as HTMLElement).closest("a");
        if (link) {
          scaleXTo(1);
          scaleYTo(1);
        }
      };
      document.addEventListener("mouseover", onOver);
      document.addEventListener("mouseout", onOut);
      gsap.ticker.add(tick);

      window.addEventListener("mousemove", onMove);
      return () => {
        window.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseover", onOver);
        document.removeEventListener("mouseout", onOut);
        gsap.ticker.remove(tick);
      };
    },
    { scope: container },
  );
}
