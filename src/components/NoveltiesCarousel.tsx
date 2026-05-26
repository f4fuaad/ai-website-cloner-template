"use client";

import Image from "next/image";
import { useRef } from "react";
import { ChevronLeftIcon, ChevronRightIcon, ArrowRightIcon } from "./icons";
import type { NoveltyCard } from "@/types";

const novelties: NoveltyCard[] = [
  {
    id: "etablisseurs-galets",
    name: "Établisseurs Galets",
    description:
      "A sculptural timepiece inspired by the water-polished stones of the Vallée de Joux, shaped around the hand-finished Calibre 3098.",
    image: "/images/lookbook-vert-royal-oak.jpg",
    href: "#",
  },
  {
    id: "code-1159",
    name: "Code 11.59 Open-worked",
    description:
      "An architectural icon reimagined — the new Code 11.59 reveals the artistry of a hand-finished movement through a sapphire core.",
    image: "/images/dualtext-code1159.jpg",
    href: "#",
  },
  {
    id: "ro-offshore",
    name: "Royal Oak Offshore Selfwinding",
    description:
      "Bold proportions and tactile contrasts define the new Offshore — engineered to be lived with, in any environment.",
    image: "/images/lookbook-horiz-royal-oak-offshore.jpg",
    href: "#",
  },
  {
    id: "ro-perpetual",
    name: "Royal Oak Perpetual Calendar",
    description:
      "A masterpiece of complication where time, calendar and craftsmanship converge in a single openworked dial.",
    image: "/images/lookbook-horiz-code1159.jpg",
    href: "#",
  },
];

export function NoveltiesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const t = trackRef.current;
    if (!t) return;
    t.scrollBy({ left: dir * (t.clientWidth * 0.6), behavior: "smooth" });
  };

  return (
    <section data-theme="light" className="bg-white text-[var(--ap-brand)] py-20 md:py-28">
      <div className="px-6 md:px-12 lg:px-20 mb-10 flex items-end justify-between gap-6">
        <h2 className="ap-display text-[40px] md:text-[56px] lg:text-[72px] leading-[1] max-w-[14ch]">
          Our 2026<br />novelties
        </h2>
        <a href="#" className="ap-link">
          Explore our novelties <ArrowRightIcon className="h-4 w-4" />
        </a>
      </div>

      <div className="relative">
        <div
          ref={trackRef}
          className="scrollbar-hide flex snap-x snap-mandatory overflow-x-auto scroll-smooth gap-5 px-6 md:px-12 lg:px-20"
        >
          {novelties.map((n) => (
            <a
              key={n.id}
              href={n.href}
              className="group snap-start shrink-0 w-[78vw] sm:w-[44vw] lg:w-[28vw] xl:w-[24vw]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[var(--ap-light-beige)]">
                <Image
                  src={n.image}
                  alt={n.name}
                  fill
                  sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 28vw, (min-width: 640px) 44vw, 78vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <h3 className="mt-5 text-[18px] md:text-[20px] font-light tracking-tight">
                {n.name}
              </h3>
              <p className="mt-2 text-[13px] md:text-[14px] leading-[1.5] font-light text-[var(--ap-grey-3)] max-w-[40ch]">
                {n.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase border-b border-[var(--ap-brand)] pb-1">
                Discover
              </span>
            </a>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-end gap-3 px-6 md:px-12 lg:px-20">
          <button
            onClick={() => scroll(-1)}
            aria-label="Previous"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ap-brand)] hover:bg-[var(--ap-brand)] hover:text-white transition-colors"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll(1)}
            aria-label="Next"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--ap-brand)] hover:bg-[var(--ap-brand)] hover:text-white transition-colors"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
