"use client";
import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";

const product = {
  name: "Wireless Headphones",
  price: 89.99,
  image: "https://picsum.photos/seed/headphones/400/400",
};

export default function GSAPMapRangeClamp() {
  const container = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useGSAP(
    () => {
      const cr = cardRef.current;
      if (!cr) return;

      const xTo = gsap.quickTo(cr, "rotationY", {
        duration: 0.4,
        ease: "power3",
      });
      const yTo = gsap.quickTo(cr, "rotationX", {
        duration: 0.4,
        ease: "power3",
      });
      const changeTheColor = gsap.utils.interpolate("#1e40af", "#be185d");
      const onMove = (e: MouseEvent) => {
        const rect = cr.getBoundingClientRect();
        const nx = gsap.utils.clamp(
          0,
          1,
          gsap.utils.normalize(0, rect.width, e.clientX - rect.left),
        );
        const ny = gsap.utils.clamp(
          0,
          1,
          gsap.utils.normalize(0, rect.height, e.clientY - rect.top),
        );
        xTo(gsap.utils.mapRange(0, 1, -15, 15, nx)); // rotateY setter
        yTo(gsap.utils.mapRange(0, 1, 15, -15, ny)); // rotateX setter
        if (!buttonRef.current) return;
        buttonRef.current.style.backgroundColor = changeTheColor(
          gsap.utils.clamp(0, 1, e.clientX / window.innerWidth),
        );
      };
      const onLeave = () => {
        xTo(0);
        yTo(0);
        if (!buttonRef.current) return;
        buttonRef.current.style.backgroundColor = changeTheColor(0);
      };
      cr.addEventListener("mousemove", onMove);
      cr.addEventListener("mouseleave", onLeave);
      return () => {
        cr.removeEventListener("mousemove", onMove);
        cr.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: container },
  );

  return (
    <div
      className="flex flex-col w-full h-screen justify-center items-center p-2 gap-2"
      ref={container}
    >
      <div className="flex h-full w-full items-center justify-center perspective-distant">
        <div
          ref={cardRef}
          className="tilt-card w-[320px] h-125 bg-zinc-700 p-2 rounded-md overflow-hidden transform-3d"
        >
          <img
            src={product.image}
            className="card-img rounded-md object-cover"
          />
          <h3 className="text-xl tracking-normal leading-normal mt-1 text-gray-200">
            {product.name}
          </h3>
          <p className="italic text-zinc-100 tracking-wider text-4xl">
            {product.price}
          </p>
          <div>
            <ul>
              <li>Best in the market</li>
              <li>Buy 1 get one free</li>
              <li>Random shop coupen here</li>
            </ul>
          </div>
          <button
            ref={buttonRef}
            className="card-btn rounded-md p-1 cursor-pointer bg-blue-800"
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
