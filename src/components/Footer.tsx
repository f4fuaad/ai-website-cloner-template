import Image from "next/image";
import type { FooterColumn } from "@/types";
import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
  LinkedInIcon,
  WeChatIcon,
  WeiboIcon,
  GlobeIcon,
} from "./icons";

const columns: FooterColumn[] = [
  {
    title: "Watches",
    links: [
      { label: "Code 11.59 by Audemars Piguet", href: "#" },
      { label: "Royal Oak", href: "#" },
      { label: "Royal Oak Offshore", href: "#" },
      { label: "Royal Oak Concept", href: "#" },
      { label: "[Re]master", href: "#" },
    ],
  },
  {
    title: "Our World",
    links: [
      { label: "About Audemars Piguet", href: "#" },
      { label: "Heritage", href: "#" },
      { label: "Manufacture", href: "#" },
      { label: "AP Houses & Boutiques", href: "#" },
      { label: "Sustainability", href: "#" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Find a watch", href: "#" },
      { label: "Book an appointment", href: "#" },
      { label: "Maintenance & repair", href: "#" },
      { label: "Warranty", href: "#" },
      { label: "Contact us", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of use", href: "#" },
      { label: "Privacy policy", href: "#" },
      { label: "Cookie policy", href: "#" },
      { label: "Modern Slavery Statement", href: "#" },
    ],
  },
];

const socials = [
  { Icon: InstagramIcon, label: "Instagram" },
  { Icon: FacebookIcon, label: "Facebook" },
  { Icon: YoutubeIcon, label: "YouTube" },
  { Icon: LinkedInIcon, label: "LinkedIn" },
  { Icon: WeChatIcon, label: "WeChat" },
  { Icon: WeiboIcon, label: "Weibo" },
];

export function Footer() {
  return (
    <footer data-theme="dark" className="bg-[var(--ap-footer)] text-white">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12 lg:px-20 py-16 md:py-20">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Image
              src="/logos/audemars-piguet-logo-white.svg"
              alt="Audemars Piguet"
              width={220}
              height={48}
              className="h-10 w-auto"
            />
            <p className="mt-6 text-[13px] leading-[1.6] font-light opacity-80 max-w-[28ch]">
              Le Brassus, Vallée de Joux — Switzerland.
              Crafting fine watches since 1875.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {socials.map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="opacity-80 hover:opacity-100 transition-opacity"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="text-[12px] font-normal tracking-[0.15em] uppercase opacity-90">
                {c.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[13px] font-light opacity-80 hover:opacity-100 transition-opacity"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/15 pt-8">
          <button className="flex items-center gap-2 text-[13px] tracking-[0.05em] hover:opacity-80 transition-opacity">
            <GlobeIcon className="h-4 w-4" />
            United States — English
          </button>
          <p className="text-[12px] opacity-60">
            © {new Date().getFullYear()} Audemars Piguet. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
