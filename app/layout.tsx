import type { Metadata, Viewport } from "next";
import { Instrument_Sans } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const title = "Akhil Nair · Product & UX designer who ships";
const description =
  "Product and UX designer with 2+ years on enterprise products for clients like 3M and Amaron. 11 websites designed, built and shipped since March 2026.";

export const metadata: Metadata = {
  metadataBase: new URL("https://akhilnair.design"),
  title: { default: title, template: "%s · Akhil Nair" },
  description,
  openGraph: { title, description, type: "website", images: ["/og.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og.jpg"] },
};

export const viewport: Viewport = {
  themeColor: "#f3f3ef",
};

// Runs before first paint: starts the signature preloader, hides fade-ins only when JS is available,
// and shows everything anyway if the scripts stall.
const preload = `(function(){var d=document.documentElement;d.classList.add('js');try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('loading')}catch(e){}setTimeout(function(){if(!d.classList.contains('rv-ready'))d.classList.add('rv-off')},6000)})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preload }} />
      </head>
      <body suppressHydrationWarning>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
