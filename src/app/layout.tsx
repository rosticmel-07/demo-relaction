import type { Metadata, Viewport } from "next";
import { Sofia_Sans_Extra_Condensed, Wix_Madefor_Text } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { StayProvider } from "@/components/StayProvider";

const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin", "cyrillic"], weight: ["600", "700", "800"], variable: "--ff-display", display: "swap" });
const text = Wix_Madefor_Text({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700"], variable: "--ff-text", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Плесо. Будиночки над лісовим озером", template: "%s | Плесо" },
  description: "Чотири будиночки на березі лісового озера на Волині. Оберіть дати, побачте ціну й забронюйте за хвилину.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e252b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${display.variable} ${text.variable}`}>
      <body>
        <StayProvider>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
        </StayProvider>
      </body>
    </html>
  );
}
