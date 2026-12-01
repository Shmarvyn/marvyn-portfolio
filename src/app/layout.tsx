import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Footer } from "@/components/Footer";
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
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0f0f" },
  ],
};

// Runs before first paint: stored choice wins, otherwise follow the system
// setting (and keep following it live until the visitor picks a theme).
const themeScript = `(function(){var d=document.documentElement,k='theme',mq=window.matchMedia('(prefers-color-scheme: dark)');function stored(){try{var v=localStorage.getItem(k);return v==='light'||v==='dark'?v:null}catch(e){return null}}function apply(){var t=stored()||(mq.matches?'dark':'light');d.setAttribute('data-theme',t);d.style.colorScheme=t}apply();if(mq.addEventListener)mq.addEventListener('change',function(){if(!stored())apply()});window.__setTheme=function(t){try{if(t){localStorage.setItem(k,t)}else{localStorage.removeItem(k)}}catch(e){}apply()}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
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
