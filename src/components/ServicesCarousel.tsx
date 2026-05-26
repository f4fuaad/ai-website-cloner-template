"use client";

import Image from "next/image";
import type { ServiceCard } from "@/types";

const services: ServiceCard[] = [
  {
    id: "find-your-watch",
    title: "Find your watch",
    description: "Compare models to find your perfect timepiece.",
    href: "#",
    icon: "/images/lookbook-vert-royal-oak.jpg",
  },
  {
    id: "appointment",
    title: "Book an appointment",
    description:
      "Experience our collections in person and receive expert watch servicing from our skilled professionals.",
    href: "#",
    icon: "/images/lookbook-horiz-royal-oak-offshore.jpg",
  },
  {
    id: "online-services",
    title: "Online services",
    description:
      "Manage warranty, request maintenance and discover personalised support — all from your account.",
    href: "#",
    icon: "/images/lookbook-horiz-code1159.jpg",
  },
];

export function ServicesCarousel() {
  return (
    <section data-theme="light" className="bg-[var(--ap-light-beige)] text-[var(--ap-brand)] py-20 md:py-24">
      <div className="px-6 md:px-12 lg:px-20 mb-10">
        <p className="ap-eyebrow text-[var(--ap-grey-3)]">Our Services</p>
      </div>
      <div className="px-6 md:px-12 lg:px-20 grid gap-6 md:grid-cols-3">
        {services.map((s) => (
          <a
            key={s.id}
            href={s.href}
            className="group block bg-white overflow-hidden hover:shadow-[0_5px_15px_0_#00000010] transition-shadow"
          >
            {s.icon && (
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={s.icon}
                  alt={s.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
            )}
            <div className="p-7 lg:p-8">
              <h3 className="ap-display text-[26px] lg:text-[32px] leading-[1.05]">{s.title}</h3>
              <p className="mt-3 text-[14px] leading-[1.55] font-light text-[var(--ap-grey-5)]">
                {s.description}
              </p>
              <span className="mt-5 inline-flex items-center gap-2 text-[12px] tracking-[0.1em] uppercase border-b border-current pb-1">
                Discover more
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
