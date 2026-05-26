import type { SVGProps } from "react";

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <line x1="15.5" y1="15.5" x2="21" y2="21" strokeLinecap="round" />
    </svg>
  );
}

export function GlobeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" {...props}>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  );
}

export function AccountIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" {...props}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" strokeLinecap="round" />
    </svg>
  );
}

export function PlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M7 5l12 7-12 7V5z" />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <line x1="3" y1="12" x2="21" y2="12" strokeLinecap="round" />
      <polyline points="14 6 21 12 14 18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <line x1="5" y1="19" x2="19" y2="5" strokeLinecap="round" />
      <polyline points="9 5 19 5 19 15" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <polyline points="9 6 15 12 9 18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <polyline points="15 6 9 12 15 18" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <line x1="3" y1="7" x2="21" y2="7" strokeLinecap="round" />
      <line x1="3" y1="17" x2="21" y2="17" strokeLinecap="round" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <line x1="5" y1="5" x2="19" y2="19" strokeLinecap="round" />
      <line x1="19" y1="5" x2="5" y2="19" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <line x1="12" y1="4" x2="12" y2="20" strokeLinecap="round" />
      <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
    </svg>
  );
}

export function VolumeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" {...props}>
      <path d="M5 9h3l4-4v14l-4-4H5z" strokeLinejoin="round" />
      <path d="M16 8c1.5 1.5 1.5 6.5 0 8" strokeLinecap="round" />
    </svg>
  );
}

export function PauseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <rect x="6" y="5" width="4" height="14" />
      <rect x="14" y="5" width="4" height="14" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13 22V12.7h3.1l.5-3.6H13V6.8c0-1 .3-1.7 1.7-1.7h1.9V2c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.6H6.4v3.6h3v9.3z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.7" fill="currentColor" />
    </svg>
  );
}

export function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 8s-.2-1.4-.8-2c-.8-.8-1.6-.8-2-.9C16.4 5 12 5 12 5s-4.4 0-7.2.1c-.4 0-1.2 0-2 .9-.6.6-.8 2-.8 2S2 9.6 2 11.2v1.6C2 14.4 2 16 2 16s.2 1.4.8 2c.8.8 1.8.8 2.3.9C6.6 19 12 19 12 19s4.4 0 7.2-.1c.4-.1 1.2-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.6C22.2 9.6 22 8 22 8zM10 14.5v-5l4.5 2.5z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM8.3 18H5.7V9.7h2.6V18zM7 8.6c-.8 0-1.5-.7-1.5-1.5S6.2 5.6 7 5.6s1.5.7 1.5 1.5S7.8 8.6 7 8.6zM18.3 18h-2.6v-4.3c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2V18h-2.6V9.7H12.6v1.1c.4-.6 1.2-1.3 2.5-1.3 2.6 0 3.2 1.7 3.2 4z" />
    </svg>
  );
}

export function ThreadsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.2 2C7 2 4 5 4 12s3 10 8.2 10c4 0 6.6-1.8 7.5-4.6.4-1.3.4-2.4 0-3.5-.7-1.8-2.4-3-4.7-3.3-2.5-.3-4.4.6-5.2 2.5-.5 1.2-.4 2.4.4 3.3.7.8 1.8 1.3 3 1.3 1.4 0 2.4-.7 2.7-1.9.1-.4.5-.6.9-.5.4.1.6.5.5.9-.5 1.7-2.2 2.9-4.2 2.9-1.6 0-3.1-.6-4-1.7-1.1-1.3-1.3-3-.6-4.7 1.1-2.4 3.5-3.7 6.6-3.3 2.8.3 4.9 1.9 5.8 4.2.5 1.3.6 2.7.1 4.2C19.7 19.6 16.7 22 12.2 22 6.2 22 2.5 18.3 2.5 12S6.2 2 12.2 2c2.6 0 4.7.6 6.4 1.9.3.2.4.7.2 1-.2.3-.7.4-1 .2C16.4 4 14.5 3.5 12.2 3.5z" />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 3h3.308l-7.227 8.26L22 21h-6.808l-5.336-6.96L3.751 21H.443l7.73-8.835L0 3h6.974l4.83 6.39L18.244 3z" />
    </svg>
  );
}

export function WeChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9.5 4C5.4 4 2 6.7 2 10.1c0 1.9 1.1 3.7 2.8 4.8l-.7 2.1 2.5-1.3c.9.2 1.8.4 2.7.4h.5C9.6 13.5 12.5 11 16 11c.4 0 .8 0 1.2.1C16.7 7.7 13.4 4 9.5 4zm-2 4.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm5 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM16 12c-3.3 0-6 2.2-6 4.9 0 1.5.9 2.9 2.4 3.8l-.6 1.7 2.1-1.1c.7.2 1.4.3 2.1.3 3.3 0 6-2.2 6-4.9S19.3 12 16 12zm-2 3a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6zm4 0a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
    </svg>
  );
}

export function WeiboIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M10.1 20.4c-4 .4-7.5-1.5-7.8-4.2-.3-2.7 2.7-5.2 6.7-5.6 4-.4 7.5 1.5 7.8 4.2.3 2.7-2.7 5.2-6.7 5.6zm-.9-5.7c-1.7.2-3 1.3-2.9 2.5.1 1.2 1.6 2 3.4 1.8 1.7-.2 3-1.3 2.9-2.5-.1-1.2-1.7-2-3.4-1.8zm.1 1.3c.3-.4.9-.6 1.4-.4.5.2.6.7.3 1.1-.3.4-.9.6-1.4.4-.5-.2-.6-.7-.3-1.1zm-1.9.8c-.4.7-1.4 1-2.2.7-.8-.3-1.1-1.1-.7-1.8.4-.7 1.3-1 2.1-.7.8.3 1.1 1.1.8 1.8zm6.9-9c-.5-.1-.8-.6-.7-1 .3-1.4-.5-2.7-1.9-3-.5-.1-.8-.6-.7-1 .1-.5.6-.8 1-.7 2.3.5 3.7 2.7 3.2 5-.1.4-.6.8-.9.7zm2.3.9c-.4-.1-.7-.5-.6-.9.6-2.5-1-5-3.6-5.5-.4-.1-.7-.5-.6-.9.1-.4.5-.7.9-.6 3.4.7 5.6 4 4.8 7.4-.1.4-.5.6-.9.5z" />
    </svg>
  );
}
