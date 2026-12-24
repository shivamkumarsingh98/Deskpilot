import type { Metadata } from "next";
import { Inter, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "DeskPilot — Talk. It clicks.",
  description:
    "Real-time desktop automation agent for Windows 10/11. Hands-free voice control, zero-LLM fast routing, and strict safety checks. macOS & Linux coming soon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${newsreader.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-full bg-[#fcfcfb] font-sans text-[#07162b] selection:bg-[#ff5a36]/15 selection:text-[#07162b] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
