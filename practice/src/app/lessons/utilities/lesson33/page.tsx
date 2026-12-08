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
];

export default function GSAPWrapAndYOYO() {
  const container = useRef<HTMLDivElement>(null);
  const indexRef = useRef<number>(0);
  const { contextSafe } = useGSAP(() => {}, { scope: container });

  const goTo = contextSafe((direction: number) => {
    const currentIndex = indexRef.current;
    const next = gsap.utils.wrapYoyo(
      0,
      cards.length - 1,
      currentIndex + direction,
    );
    gsap.to(`.card-${currentIndex}`, {
      x: -100 * direction,
      autoAlpha: 0,
      overwrite: "auto",
    });
    gsap.fromTo(
      `.card-${next}`,
      {
        x: 100 * direction,
      },
      {
        x: 0,
        autoAlpha: 1,
        overwrite: "auto",
      },
    );
    indexRef.current = next;

    const root = container.current;
    if (!root) return;

    const oldDot = root.querySelector(`.dot-${currentIndex}`);
    const nextDot = root.querySelector(`.dot-${next}`);

    oldDot?.classList.replace("bg-lime-400", "bg-lime-200");
    nextDot?.classList.replace("bg-lime-200", "bg-lime-400");
  });
  const prevHandler = () => {
    goTo(-1);
  };
  const nextHandler = () => {
    goTo(1);
  };

  return (
    <div
      className="w-full h-screen flex items-center justify-center flex-col gap-10"
      ref={container}
    >
      <div className="overflow-hidden relative h-80 w-80 rounded-lg">
        {cards.map((card, index) => (
          <div
            className={`absolute card-${index} ${index === 0 ? "visible" : "invisible"} h-80 w-80 bg-lime-100 shadow-lg rounded-lg overflow-hidden flex flex-col justify-between items-center`}
            key={index}
          >
            <h1 className="text-lime-800 font-sans text-center font-medium font-stretch-105% p-2">
              {card.name}
            </h1>
            <img
              src={card.image}
              alt={card.name}
              className="w-full h-48 object-cover"
            />
            <p className="p-2 text-lime-900 text-2xl font-light text-center font-stretch-105%">
              {card.description}
            </p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4">
        <div>
          <button
            onClick={() => prevHandler()}
            className="prev bg-lime-900 text-lime-200 rounded-lg cursor-pointer p-2"
          >
            Prev
          </button>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: cards.length }).map((_, index) => (
            <div
              key={index}
              className={`dot-${index} h-4 w-4 rounded-full ${index === 0 ? "bg-lime-400" : "bg-lime-200"}`}
            ></div>
          ))}
        </div>
        <div>
          <button
            onClick={() => nextHandler()}
            className="next bg-lime-900 text-lime-200 rounded-lg cursor-pointer p-2"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
