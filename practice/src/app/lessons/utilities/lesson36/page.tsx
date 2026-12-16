"use client";
import { useRef } from "react";
import useCursor from "./useLerpCursor";

export default function GSAPQuickTo() {
  const container = useRef<HTMLDivElement>(null);
  useCursor(container);
  return (
    <div className="cursor-none min-h-screen relative" ref={container}>
      <div
        className="cursor fixed h-6 w-6 top-0 left-0 rounded-full mix-blend-difference
        bg-white z-50 pointer-events-none "
      ></div>
      <a href="#" className="absolute top-10 left-10 cursor-none">
        Home
      </a>
      <a href="#" className="absolute bottom-10 right-10 cursor-none">
        Products
      </a>
      <a href="#" className="absolute top-1/2 left-1/2 cursor-none">
        Team
      </a>
      <a href="#" className="absolute top-10 right-10 cursor-none">
        About
      </a>
      <a href="#" className="absolute bottom-10 left-10 cursor-none">
        Contact
      </a>
    </div>
  );
}
