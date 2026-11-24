"use client";
import { useRef } from "react";
import { useGSAP, gsap } from "@/lib/gsap";

const products = [
  {
    name: "Wireless Headphones",
    price: 89.99,
    image: "https://picsum.photos/seed/headphones/400/400",
  },
  {
    name: "Smart Watch",
    price: 129.99,
    image: "https://picsum.photos/seed/watch/400/400",
  },
  {
    name: "Mechanical Keyboard",
    price: 74.5,
    image: "https://picsum.photos/seed/keyboard/400/400",
  },
  {
    name: "Gaming Mouse",
    price: 49.99,
    image: "https://picsum.photos/seed/mouse/400/400",
  },
  {
    name: "Bluetooth Speaker",
    price: 59.99,
    image: "https://picsum.photos/seed/speaker/400/400",
  },
  {
    name: "Digital Camera",
    price: 499.99,
    image: "https://picsum.photos/seed/camera/400/400",
  },
  {
    name: "Running Shoes",
    price: 89.5,
    image: "https://picsum.photos/seed/shoes/400/400",
  },
  {
    name: "Travel Backpack",
    price: 65.0,
    image: "https://picsum.photos/seed/backpack/400/400",
  },
  {
    name: "Sunglasses",
    price: 39.99,
    image: "https://picsum.photos/seed/sunglasses/400/400",
  },
];

export function ProductRow() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".card", container.current);
      const cleanUps: (() => void)[] = [];
      cards.forEach((card: HTMLElement) => {
        const tl = gsap.timeline({
          paused: true,
          defaults: {
            duration: 0.3,
            ease: "power2.out",
          },
        });
        const cardImg = card.querySelector(".card-img");
        const cardButton = card.querySelector(".card-btn");
        tl.to(card, {
          y: -8,
        })
          .to(
            cardImg,
            {
              scale: 1.05,
            },
            "<",
          )
          .fromTo(
            cardButton,
            {
              y: 20,
              autoAlpha: 0,
            },
            {
              y: 0,
              autoAlpha: 1,
            },
            "<",
          );
        const onEnter = () => tl.play();
        const onLeave = () => tl.reverse();
        card.addEventListener("mouseenter", onEnter);
        card.addEventListener("mouseleave", onLeave);
        cleanUps.push(() => {
          card.removeEventListener("mouseenter", onEnter);
          card.removeEventListener("mouseleave", onLeave);
        });
      });
      return () => cleanUps.forEach((cleanUp) => cleanUp());
    },
    { scope: container },
  );

  return (
    <section ref={container} className="grid grid-cols-9 gap-2">
      {products.map((p) => (
        <div
          key={p.name}
          className="card bg-zinc-700 p-2 rounded-md overflow-hidden"
        >
          <img src={p.image} className="card-img rounded-md object-cover" />
          <h3 className="text-xl tracking-normal leading-normal mt-1 text-gray-200">
            {p.name}
          </h3>
          <p className="italic text-mauve-100 tracking-wider">{p.price}</p>
          <button className="card-btn invisible rounded-md p-1 cursor-pointer bg-blue-800">
            Add to cart
          </button>
        </div>
      ))}
    </section>
  );
}

export default function GSAPArrayAndSelectUtility() {
  return (
    <div className="flex flex-col w-full h-full p-2 gap-2">
      <h1 className="text-4xl font-bold  tracking-tighter leading-relaxed text-pink-100 font-serif uppercase ">
        Trending
      </h1>
      <ProductRow />
      <h1 className="text-4xl font-bold  tracking-tighter leading-relaxed text-pink-100 font-serif uppercase">
        Export
      </h1>
      <ProductRow />
    </div>
  );
}
