import { Kiwi_Maru, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import { TopHeader } from "../shared/layout/TopHeader";
import { FloatingSusuwatari } from "../shared/ui/FloatingSusuwatari";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const kiwiMaru = Kiwi_Maru({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-ink",
  display: "swap",
});

const sacramento = localFont({
  src: "./fonts/Sacramento.ttf",
  variable: "--font-sacramento",
  display: "swap",
});

const merriweather = localFont({
  src: "./fonts/Merriweather-Italic.ttf",
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata = {
  title: "Saulo Fernandez - Perfil",
  description: "Perfil de Saulo Fernández",
  icons: {
    icon: "/img/favicon.png",
  },
  openGraph: {
    title: "Perfil de Saulo Fernández",
    description: "Perfil de Saulo Fernández",
    images: ["/img/saulo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Perfil de Saulo Fernández",
    description: "Perfil de Saulo Fernández",
    images: ["/img/saulo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className={`${plusJakartaSans.variable} ${kiwiMaru.variable} ${sacramento.variable} ${merriweather.variable}`}
    >
      <body className="relative min-h-screen flex flex-col bg-parchment text-ink font-sans antialiased">
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1554310273693838"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <FloatingSusuwatari />
        <TopHeader />
        <main className="flex-1 flex flex-col w-full">
          {children}
        </main>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] box-border overflow-hidden p-1.5 sm:p-2"
        >
          <div className="viewmaster-window h-full w-full rounded-[22px] sm:rounded-[28px]" />
        </div>
      </body>
    </html>
  );
}
