import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const helveticaNeue = localFont({
  src: [
    { path: "../../public/fonts/Neue-Helvetica-25-Ultra-Light.woff2", weight: "100", style: "normal" },
    { path: "../../public/fonts/Neue-Helvetica-26-Ultra-Light-Italic.woff2", weight: "100", style: "italic" },
    { path: "../../public/fonts/Neue-Helvetica-35-Thin.woff2", weight: "200", style: "normal" },
    { path: "../../public/fonts/Neue-Helvetica-36-Thin-Italic.woff2", weight: "200", style: "italic" },
    { path: "../../public/fonts/Neue-Helvetica-45-Light.woff2", weight: "300", style: "normal" },
    { path: "../../public/fonts/Neue-Helvetica-46-Light-Italic.woff2", weight: "300", style: "italic" },
    { path: "../../public/fonts/Neue-Helvetica-55-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Neue-Helvetica-56-Regular-Italic.woff2", weight: "400", style: "italic" },
    { path: "../../public/fonts/Neue-Helvetica-65-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/Neue-Helvetica-66-Medium-Italic.woff2", weight: "500", style: "italic" },
    { path: "../../public/fonts/Neue-Helvetica-75-Bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/Neue-Helvetica-76-Bold-Italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-helvetica-neue",
  display: "swap",
});

const timesNow = localFont({
  src: [
    { path: "../../public/fonts/TimesNow-ExtraLightItalic.woff", weight: "200", style: "italic" },
  ],
  variable: "--font-times-now",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Audemars Piguet | Swiss Luxury Watches",
  description:
    "Audemars Piguet is the oldest fine watchmaking manufacturer still in the hands of its founding families (Audemars and Piguet). Discover our exquisite Swiss luxury watches.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${helveticaNeue.variable} ${timesNow.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
