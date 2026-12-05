import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Cursor } from "@/components/motion/cursor";
import "./globals.css";

// Self-hosted variable fonts (SIL Open Font License), latin subset.
const funnel = localFont({
  src: "./fonts/funnel-display-latin-wght-normal.woff2",
  variable: "--font-funnel",
  weight: "300 800",
  display: "swap",
});

const geist = localFont({
  src: "./fonts/geist-latin-wght-normal.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin-wght-normal.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Muhammad Daffa Putra Wibowo — UI/UX & Product Designer",
  description:
    "Conversion-focused UI/UX & Product Designer for fintech, SaaS and enterprise teams. 4+ years designing landing pages, dashboards and mobile apps, from Figma to live builds.",
};

// Runs before paint: marks the page as JS-enabled so animated elements can start hidden,
// and un-hides everything if the animation code has not taken over within 4 seconds.
const motionBootstrap = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem('dp-intro-seen')==='1')d.classList.add('intro-seen')}catch(e){}if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('js-motion');setTimeout(function(){if(!window.__motionReady)d.classList.remove('js-motion')},4000)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${funnel.variable} ${geist.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBootstrap }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-cream text-ink">
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
