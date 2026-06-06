import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Orbitron,
  Playfair_Display,
  Prompt,
} from "next/font/google";
import { BookThemeProvider } from "@/components/providers/BookThemeProvider";
import { ThemeDecor } from "@/components/decor/ThemeDecor";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import "./globals.css";

const prompt = Prompt({
  variable: "--font-prompt",
  subsets: ["latin", "thai"],
  weight: ["300", "400", "500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "GM24 Books — เอื้อมพระเกี้ยว ๑๘ & Zenith XXI",
    template: "%s | GM24 Books",
  },
  description:
    "เว็บไซต์แสดงหนังสือชุด เอื้อมพระเกี้ยว ๑๘ และ Zenith XXI — รุจน์โรจน์รุ่งรวี ดุษฎีดวงดารา และจักรวาลแห่งอนาคต",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      data-theme="default"
      className={`${prompt.variable} ${cormorant.variable} ${playfair.variable} ${orbitron.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col">
        <BookThemeProvider>
          <ThemeDecor />
          <Header />
          <main className="relative z-10 flex-1">{children}</main>
          <Footer />
        </BookThemeProvider>
      </body>
    </html>
  );
}
