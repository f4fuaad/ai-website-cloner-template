"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { SearchIcon, GlobeIcon, AccountIcon, MenuIcon } from "./icons";

const navLinks = [
  { label: "Watches", href: "#" },
  { label: "Our World", href: "#" },
  { label: "Stories", href: "#" },
  { label: "Services", href: "#" },
];

export function Header() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-theme]"));
    if (!sections.length) return;
    const HEADER_BAND = 60;
    const update = () => {
      let active: HTMLElement | undefined;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= HEADER_BAND && r.bottom > HEADER_BAND) {
          active = s;
          break;
        }
      }
      if (!active) active = sections[0];
      const next = (active.dataset.theme as "dark" | "light") || "dark";
      setTheme((prev) => (prev === next ? prev : next));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const dark = theme === "dark";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[60] h-[120px] transition-colors duration-300 ${
        dark ? "text-white" : "text-[var(--ap-brand)] bg-white/95 backdrop-blur"
      }`}
    >
      <div className="relative flex h-full items-center px-6 md:px-12">
        <div className="flex items-center gap-8">
          <a href="#" aria-label="150th Anniversary" className="flex items-center">
            <Image
              src="/logos/ap-150-years-black.svg"
              alt="150 years"
              width={53}
              height={45}
              unoptimized
              className={`h-[45px] w-auto transition-[filter] duration-300 ${dark ? "invert" : ""}`}
              priority
            />
          </a>
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((l) => (
              <button
                key={l.label}
                className="text-[12px] font-normal tracking-[0.05em] uppercase hover:opacity-70 transition-opacity"
              >
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <a href="#" aria-label="Audemars Piguet" className="block">
            <Image
              src={dark ? "/logos/audemars-piguet-logo-white.svg" : "/logos/audemars-piguet-logo.svg"}
              alt="Audemars Piguet"
              width={285}
              height={39}
              className="h-[39px] w-auto"
              priority
            />
          </a>
        </div>

        <div className="ml-auto flex items-center gap-6">
          <a href="#" aria-label="Search" className="hover:opacity-70 transition-opacity">
            <SearchIcon className="h-[26px] w-[22px]" />
          </a>
          <a href="#" aria-label="Region" className="hover:opacity-70 transition-opacity">
            <GlobeIcon className="h-[26px] w-[22px]" />
          </a>
          <a href="#" aria-label="Account" className="hover:opacity-70 transition-opacity">
            <AccountIcon className="h-[26px] w-[24px]" />
          </a>
          <button aria-label="Menu" className="lg:hidden">
            <MenuIcon className="h-7 w-7" />
          </button>
        </div>
      </div>
    </header>
  );
}
