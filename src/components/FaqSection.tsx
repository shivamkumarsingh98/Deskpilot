"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, X } from "lucide-react";

const ISSUES_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool/issues";

const FAQS = [
  {
    q: "What is the current status of DeskPilot?",
    a: "DeskPilot is an active alpha skeleton/prototype (~9K lines total) targeting Windows 10/11 first. It includes the wire protocol + mutual HMAC handshake, zero-LLM fast router, UIA COM bridge, offline faster-whisper voice control, safety policy engine, consent ledger, standalone DeskPilot-Setup.exe installer, and 72 unit/E2E tests.",
  },
  {
    q: "Do I need Python or Git installed?",
    a: "No. Use the one-line PowerShell installer or download DeskPilot-Setup.exe directly from the latest GitHub Release and double-click to install.",
  },
  {
    q: "Do I need an API key?",
    a: "Only for hosted providers (OpenAI-compatible, OpenRouter, Gemini, Anthropic). You can also run locally with Ollama and offline faster-whisper / whisper.cpp voice recognition.",
  },
  {
    q: "What about macOS and Linux?",
    a: "Windows 10/11 is the primary supported platform today. macOS and Linux are coming soon — reserved adapter boundaries exist in the architecture, and apps/macos/ currently holds a SwiftUI menu-bar placeholder.",
  },
  {
    q: "How does DeskPilot protect passwords and privacy?",
    a: "The persistent Windows UI Automation COM bridge enforces strict IsPassword exclusion. Audit logs are local and hash-chained, and `deskpilot report` only previews a redacted failure report — nothing is sent automatically.",
  },
  {
    q: "What commands are available after install?",
    a: "Open CMD or PowerShell and run `deskpilot setup` (first-time API key, Whisper model & mic test), `deskpilot run` (engine + hands-free voice), `deskpilot doctor` (diagnostics), or `deskpilot report` (preview redacted last failure report).",
  },
  {
    q: "How do I uninstall DeskPilot?",
    a: 'Open Windows Settings → Apps → Installed apps → DeskPilot → Uninstall. Optionally delete local config/logs with: Remove-Item -Recurse -Force "$env:USERPROFILE\\.deskpilot".',
  },
  {
    q: "Will winget be supported?",
    a: "Yes — after submission to microsoft/winget-pkgs, you will also be able to install via `winget install DeskPilot`.",
  },
];

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
        {/* Left Heading */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526071]">
            FAQ
          </p>
          <h2 className="mt-3 text-[36px] font-bold leading-[1.06] tracking-[-0.035em] text-[#07162b] sm:text-[44px]">
            Questions,
            <br />
            answered
          </h2>
          <p className="mt-4 text-[14.5px] text-[#5a6778]">
            Something else on your mind?
          </p>
          <a
            href={ISSUES_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1 border-b border-[#07162b]/35 pb-0.5 text-[13.5px] font-semibold text-[#07162b] transition hover:border-[#ff5a36] hover:text-[#ff5a36]"
          >
            <span>Open an issue on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Right Accordion */}
        <div className="border-t border-[#e5e4df]">
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="border-b border-[#e5e4df]">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5.5 text-left cursor-pointer"
                >
                  <span className="text-[16px] font-semibold text-[#07162b]">
                    {item.q}
                  </span>
                  <span className="flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-lg bg-[#f0f1f4] text-[#475569] transition hover:bg-[#e5e7ec]">
                    {isOpen ? (
                      <X className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5.5 pr-12 text-[14px] leading-[1.65] text-[#5a6778]">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
