import { Kiwi_Maru, Plus_Jakarta_Sans } from "next/font/google";
import localFont from "next/font/local";
import Script from "next/script";
import { BottomTabBar } from "../shared/layout/BottomTabBar";
import { LanguageProvider } from "../shared/i18n/LanguageContext";
import { SmoothScrollProvider } from "../shared/layout/SmoothScrollProvider";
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

const SITE_URL = "https://saulofernandez.com.ar";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Saulo Fernández | Desarrollador Full-Stack",
    template: "%s | Saulo Fernández",
  },
  description:
    "Portfolio de Saulo Fernández — Técnico Universitario en Programación y Desarrollador Full-Stack enfocado en React, Next.js, Angular, React Native y Node.js.",
  keywords: [
    "Saulo Fernández",
    "Desarrollador Full-Stack",
    "Desarrollador Frontend",
    "Técnico Universitario en Programación",
    "React",
    "Next.js",
    "Angular",
    "React Native",
    "Node.js",
    "NestJS",
    "TypeScript",
    "Portfolio",
    "Argentina",
  ],
  authors: [{ name: "Saulo Fernández", url: SITE_URL }],
  creator: "Saulo Fernández",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/img/favicon.png",
    apple: "/img/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: "Saulo Fernández",
    title: "Saulo Fernández | Desarrollador Full-Stack",
    description:
      "Técnico Universitario en Programación y Desarrollador Full-Stack. Explorá mis proyectos, experiencia y formas de contacto.",
    images: [
      {
        url: "/img/saulo.png",
        width: 512,
        height: 512,
        alt: "Saulo Fernández",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Saulo Fernández | Desarrollador Full-Stack",
    description:
      "Técnico Universitario en Programación y Desarrollador Full-Stack. Explorá mis proyectos, experiencia y formas de contacto.",
    images: ["/img/saulo.png"],
  },
  robots: {
    index: true,
    follow: true,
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
        <LanguageProvider>
          <SmoothScrollProvider>
            <FloatingSusuwatari />
            <TopHeader />
            <main className="flex-1 flex flex-col w-full">
              {children}
            </main>
            <BottomTabBar />
          </SmoothScrollProvider>
        </LanguageProvider>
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
