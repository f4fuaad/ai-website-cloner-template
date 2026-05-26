"use client";

import { useState } from "react";
import { ArrowRightIcon } from "./icons";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section data-theme="dark" className="bg-[var(--ap-brand)] text-white py-20 md:py-28">
      <div className="mx-auto max-w-[800px] px-6 text-center">
        <p className="ap-eyebrow opacity-80">Newsletter</p>
        <h2 className="ap-display mt-4 text-[40px] md:text-[56px] lg:text-[64px] leading-[1.05]">
          Get the Latest News
        </h2>
        <p className="mt-5 text-[15px] md:text-[16px] leading-[1.55] font-light opacity-80 max-w-[55ch] mx-auto">
          Be the first to receive the latest news on our brand, products and upcoming events.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="mt-10 flex max-w-[480px] mx-auto items-center gap-0 border-b border-white/40 focus-within:border-white transition-colors"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 bg-transparent px-1 py-3 text-[15px] outline-none placeholder:text-white/60"
          />
          <button
            type="submit"
            aria-label="Subscribe"
            className="flex h-12 w-12 items-center justify-center rounded-full hover:bg-white hover:text-[var(--ap-brand)] transition-colors"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </form>
        {submitted && (
          <p className="mt-4 text-[13px] text-white/80">Thank you for subscribing.</p>
        )}
      </div>
    </section>
  );
}
