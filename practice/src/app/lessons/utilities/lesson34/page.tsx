"use client";
import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";

const cards = [
  {
    name: "card 1",
    description: "This is card 1",
    image: "https://picsum.photos/seed/card1/400/400",
  },
  {
    name: "card 2",
    description: "This is card 2",
    image: "https://picsum.photos/seed/card2/400/400",
  },
  {
    name: "card 3",
    description: "This is card 3",
    image: "https://picsum.photos/seed/card3/400/400",
  },
  {
    name: "card 4",
    description: "This is card 4",
    image: "https://picsum.photos/seed/card4/400/400",
  },
  {
    name: "card 5",
    description: "This is card 5",
    image: "https://picsum.photos/seed/card5/400/400",
  },
  {
    name: "card 6",
    description: "This is card 6",
    image: "https://picsum.photos/seed/card6/400/400",
  },
  {
    name: "card 7",
    description: "This is card 7",
    image: "https://picsum.photos/seed/card7/400/400",
  },
  {
    name: "card 8",
    description: "This is card 8",
    image: "https://picsum.photos/seed/card8/400/400",
  },
  {
    name: "card 9",
    description: "This is card 9",
    image: "https://picsum.photos/seed/card9/400/400",
  },
  {
    name: "card 10",
    description: "This is card 10",
    image: "https://picsum.photos/seed/card10/400/400",
  },
  {
    name: "card 11",
    description: "This is card 11",
    image: "https://picsum.photos/seed/card11/400/400",
  },
  {
    name: "card 12",
    description: "This is card 12",
    image: "https://picsum.photos/seed/card12/400/400",
  },
];

export default function GSAPSnap() {
  const container = useRef<HTMLDivElement>(null);
  const { contextSafe } = useGSAP(() => {}, { scope: container });

  const onSuffle = contextSafe(() => {
    const randomX = gsap.utils.pipe(
      gsap.utils.random(0, 560, true),
      gsap.utils.snap(80),
    );
    const randomY = gsap.utils.pipe(
      gsap.utils.random(0, 400, true),
      gsap.utils.snap(80),
    );
    const tiles = gsap.utils.toArray<HTMLElement>(".tile", container.current);
    gsap.utils.shuffle(tiles);
    gsap.to(tiles, {
      x: () => randomX(),
      y: () => randomY(),
      overwrite: "auto",
      stagger: 0.03,
    });
  });

  return (
    <div
      className="w-full h-screen flex items-center justify-center flex-col gap-10"
      ref={container}
    >
      <div
        className="overflow-hidden  relative h-120 w-160 outline outline-gray-400"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ccc 1px, transparent 1px), linear-gradient(to bottom, #ccc 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      >
        {cards.map((card, index) => (
          <div
            className={`tile absolute top-0 left-0 h-20 w-20 bg-lime-100 shadow-lg overflow-hidden flex flex-col justify-between items-center`}
            key={index}
          >
            <img
              src={card.image}
              alt={card.name}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <div>
          <button
            onClick={onSuffle}
            className="next bg-lime-900 text-lime-200 rounded-lg cursor-pointer p-2"
          >
            Suffle
          </button>
        </div>
      </div>
    </div>
  );
}
