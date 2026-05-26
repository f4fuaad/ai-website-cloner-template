"use client";

import Image from "next/image";

export function HeroExperiences() {
  return (
    <section data-theme="dark" className="relative h-screen min-h-[100dvh] w-full overflow-hidden bg-black text-white">
      <Image
        src="/images/hero-experiences-masterclasses.jpg"
        alt="Masterclasses at AP Lab Geneva"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/60" />

      <div className="relative z-10 flex h-full flex-col items-center justify-end pb-32 text-center px-6">
        <h2 className="ap-display text-[52px] md:text-[72px] lg:text-[96px] leading-[1] max-w-[16ch]">
          Experiences unveiling<br />the secrets of watchmaking
        </h2>
        <p className="mt-8 max-w-[60ch] text-[15px] md:text-[16px] leading-[1.55] font-light opacity-90">
          Explore the world of Haute Horlogerie at the AP Lab Geneva and through immersive Masterclasses,
          where creativity, passion and ingenuity converge.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#" className="ap-pill ap-pill-dark text-white">
            <span>Discover the AP Lab</span>
          </a>
          <a href="#" className="ap-pill ap-pill-dark text-white">
            <span>Discover the Masterclasses</span>
          </a>
        </div>
      </div>
    </section>
  );
}
