"use client";

import { useRef, useState } from "react";
import { PlayIcon, PauseIcon, VolumeIcon } from "./icons";

export function HeroBrandCampaign() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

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
    <section data-theme="dark" className="relative h-screen min-h-[100dvh] w-full overflow-hidden bg-black">
      <video
        ref={videoRef}
        autoPlay
        muted={muted}
        loop
        playsInline
        poster="/images/hero-brand-campaign-poster.jpg"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center",
          transform: "scale(2.5)",
          transformOrigin: "center",
        }}
      >
        <source src="/videos/hero-brand-campaign-ro-qp.mp4" type="video/mp4" />
      </video>

      {/* dark overlay for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />

      {/* Centered headline */}
      <div className="relative z-10 flex h-full flex-col items-center justify-end pb-24 text-center text-white">
        <p className="ap-eyebrow mb-4 opacity-90">A new chapter</p>
        <h1 className="ap-display text-[64px] md:text-[88px] lg:text-[112px] leading-[0.95] tracking-tight px-6">
          Crafted for those<br />who shape time
        </h1>
        <a href="#" className="ap-pill ap-pill-dark mt-10 text-white">
          <span>Discover</span>
        </a>
      </div>

      {/* Video controls bottom-right */}
      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-3 text-white">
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
