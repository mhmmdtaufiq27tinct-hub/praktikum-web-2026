import type { Metadata } from "next";
import { Bebas_Neue, JetBrains_Mono, Manrope } from "next/font/google";
import CursorGlow from "@/components/CursorGlow";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

const display = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
});

const sans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "YORU — Streaming & Unduh Anime, Game, Light Novel",
    template: "%s · YORU",
  },
  description:
    "YORU adalah portal sinematik untuk streaming dan mengunduh anime, game, dan light novel. Temukan rilisan terbaru, batch lengkap, dan komunitas malam panjang.",
  keywords: ["anime", "game", "light novel", "streaming", "download", "batch", "ongoing"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <CursorGlow />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
