"use client";

import React, { useEffect, useState } from "react";
import { ArrowDown, ArrowRight, Star } from "lucide-react";
import { DropIcon } from "./DropIcon";

const REPO_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool";
const DIRECT_DOWNLOAD_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool/releases/latest/download/DeskPilot-Setup.exe";

const NAV_LINKS = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Use cases", href: "#use-cases" },
  { label: "Who it's for", href: "#who-its-for" },
  { label: "Compare", href: "#compare" },
  { label: "FAQ", href: "#faq" },
  { label: "Install", href: "#install" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-50 w-full">
      {/* Top Alpha status bar */}
      <div className="flex min-h-9 w-full items-center justify-center bg-[#071326] px-3 py-1.5 text-[11.5px] sm:text-[12px] text-white/80">
        <a
          href={DIRECT_DOWNLOAD_URL}
          className="inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-center transition hover:text-white"
        >
          <span className="font-semibold text-white">DeskPilot Alpha</span>
          <span className="text-white/35">·</span>
          <span className="text-white/80">
            Windows 10/11 first (macOS &amp; Linux coming soon)
          </span>
          <span className="inline-flex items-center gap-1 font-medium text-[#48D189]">
            Download DeskPilot-Setup.exe
            <ArrowRight className="h-3 w-3" />
          </span>
        </a>
      </div>

      {/* Main sticky navbar */}
      <header
        className={`w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-[#e5e4df]/80 bg-[#fcfcfb]/90 backdrop-blur-md shadow-[0_6px_24px_-16px_rgba(7,22,43,0.12)]"
            : "bg-[#fcfcfb]"
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#"
            className="flex shrink-0 items-center gap-2.5 text-[19px] font-bold tracking-[-0.03em] text-[#07162b]"
          >
            <DropIcon size={28} variant="idle" tilt={0} />
            <span>DeskPilot</span>
          </a>

          {/* Center nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-[13.5px] font-medium text-[#3c4a5c] transition-colors hover:text-[#07162b]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-2.5">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full border border-[#d9d8d3] bg-white px-4 text-[13px] font-medium text-[#07162b] shadow-[0_1px_2px_rgba(7,22,43,0.04)] transition hover:border-[#b8b7b1] hover:bg-[#fafaf8]"
            >
              <Star className="mr-1.5 h-3.5 w-3.5 text-[#3c4a5c]" />
              <span>GitHub</span>
              <span className="mx-2.5 h-3.5 w-px bg-[#e4e3de]" />
              <span className="text-[#5a6778]">Alpha</span>
            </a>

            <a
              href={DIRECT_DOWNLOAD_URL}
              className="inline-flex h-9 sm:h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0a1b30] px-3.5 sm:px-4.5 text-[12px] sm:text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(10,27,48,0.55)] transition hover:bg-[#132944] active:scale-[0.98]"
            >
              <ArrowDown className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Download for Windows</span>
              <span className="sm:hidden">Download</span>
            </a>
          </div>
        </div>
      </header>
    </div>
  );
}
