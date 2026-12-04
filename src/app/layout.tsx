import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { Nav } from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Marvyn Anthony — Product Designer",
    template: "%s — Marvyn Anthony",
  },
  description:
    "Marvyn Anthony is a product, UX and web designer in Portland, OR. I design intuitive products and scalable systems that align usability with business goals.",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f5f1" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
};

// Runs before first paint: stored choice wins, otherwise follow the system
// setting (and keep following it live until the visitor picks a theme).
const themeScript = `(function(){var d=document.documentElement,k='theme',mq=window.matchMedia('(prefers-color-scheme: dark)'),rm=window.matchMedia('(prefers-reduced-motion: reduce)'),ta=0;function stored(){try{var v=localStorage.getItem(k);return v==='light'||v==='dark'?v:null}catch(e){return null}}function apply(anim){var t=stored()||(mq.matches?'dark':'light');if(anim&&!rm.matches&&d.getAttribute('data-theme')!==t){d.setAttribute('data-theme-anim','');clearTimeout(ta);ta=setTimeout(function(){d.removeAttribute('data-theme-anim')},340)}d.setAttribute('data-theme',t);d.style.colorScheme=t}apply(false);if(mq.addEventListener)mq.addEventListener('change',function(){if(!stored())apply(true)});window.__setTheme=function(t){try{if(t){localStorage.setItem(k,t)}else{localStorage.removeItem(k)}}catch(e){}apply(true)}})();`;

// Flags the first view of a session for the loader before first paint. Skipped
// for reduced motion; sessionStorage is the "once per session" memory.
const introScript = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('ql-intro'))return;sessionStorage.setItem('ql-intro','1');d.setAttribute('data-intro','on')}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body>
        <Loader />
        <a
          href="#main"
          className="t-nav fixed left-4 top-4 z-[100] -translate-y-24 rounded-[4px] bg-ink px-4 py-3 text-page focus:translate-y-0"
        >
          Skip to content
        </a>
        <Nav />
        <div id="page" className="flex min-h-svh flex-col">
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
