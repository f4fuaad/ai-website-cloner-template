"use client";

import { useRef, useState } from "react";
import { PlayIcon, PauseIcon, VolumeIcon } from "./icons";

export function HeroInsideTheDream() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section data-theme="dark" className="relative h-screen min-h-[100dvh] w-full overflow-hidden bg-black text-white">
      <video
        ref={videoRef}
        autoPlay
        muted={muted}
        loop
        playsInline
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
        }}
      >
        <source src="/videos/hero-inside-the-dream.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

      <div className="relative z-10 flex h-full flex-col items-start justify-end p-12 lg:p-20 max-w-[700px]">
        <p className="ap-eyebrow opacity-90">A Behind-the-Scenes Movie</p>
        <h2 className="ap-display mt-4 text-[60px] md:text-[88px] lg:text-[112px] leading-[0.95]">
          Inside<br />the Dream
        </h2>
        <p className="mt-6 text-[15px] md:text-[16px] leading-[1.55] font-light opacity-90 max-w-[52ch]">
          Enter the world of Haute Horlogerie through the lens of the camera, and discover the artisans,
          ateliers and ideas that bring our timepieces to life.
        </p>
        <a href="#" className="ap-pill ap-pill-dark mt-8 text-white">
          <span>Watch the film</span>
        </a>
      </div>

      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3">
        <button
          onClick={togglePlay}
          aria-label={paused ? "Play" : "Pause"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur hover:bg-white/20 transition"
        >
          {paused ? <PlayIcon className="h-4 w-4" /> : <PauseIcon className="h-4 w-4" />}
        </button>
        <button
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Unmute" : "Mute"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/40 bg-white/10 backdrop-blur hover:bg-white/20 transition"
        >
          <VolumeIcon className={`h-5 w-5 ${muted ? "opacity-50" : ""}`} />
        </button>
      </div>
    </section>
  );
}
