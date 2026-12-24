"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  FileText,
  FlaskConical,
  Folder,
  GitBranch,
  Lock,
  Monitor,
  Share,
  Star,
} from "lucide-react";
import { SkyBackdrop } from "./SkyBackdrop";
import { GitHubMark } from "./BrandLogos";

const REPO_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool";

const TOPICS = [
  "windows-11",
  "desktop-automation",
  "voice-control",
  "faster-whisper",
  "uia-bridge",
];

const FILES = [
  { name: "engine", desc: "Protocol, router, safety & CLI (~9K lines)", isFolder: true },
  { name: "runtime", desc: "Windows UIA COM bridge & Rust stubs", isFolder: true },
  { name: "packaging", desc: "DeskPilot-Setup.exe & install.ps1", isFolder: true },
  { name: "docs/MASTER_PLAN.md", desc: "Roadmap, audit report & deploy guide", isFolder: false },
];

const CARDS = [
  {
    icon: Code2,
    title: "Working on Windows today",
    desc: "HMAC handshake, zero-LLM fast router, UIA COM bridge, and offline Whisper voice control.",
    href: `${REPO_URL}/blob/main/docs/MASTER_PLAN.md`,
  },
  {
    icon: FlaskConical,
    title: "72 unit & E2E tests",
    desc: "Protocol, conformance, red-team, voice, and regression checks included.",
    href: `${REPO_URL}/blob/main/docs/AUDIT_REPORT.md`,
  },
  {
    icon: Monitor,
    title: "macOS & Linux coming soon",
    desc: "Windows 10/11 first, with reserved adapter boundaries for macOS and Linux.",
    href: `${REPO_URL}/blob/main/packaging/windows/README_DEPLOY.md`,
  },
];

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="mx-auto max-w-[1320px] scroll-mt-28 px-3 py-8 sm:px-6 lg:px-8"
    >
      <SkyBackdrop
        variant="opensource"
        className="rounded-[28px] px-6 py-16 sm:px-12 sm:py-20"
      >
        <div className="mx-auto max-w-[1140px]">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.88fr_1.12fr]">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#283a54]">
                Alpha Skeleton / Prototype
              </p>
              <h2 className="mt-3 text-[36px] font-bold leading-[1.08] tracking-[-0.035em] text-[#07162b] sm:text-[46px]">
                Built with honest engineering
              </h2>
              <p className="mt-4 max-w-[440px] text-[15px] leading-[1.6] text-[#2a3b52]">
                DeskPilot is an active alpha prototype (~9K lines) targeting
                Windows 10/11 first — not a finished production agent yet. Every
                safety policy, consent ledger check, and audit log lives locally
                where you can verify it.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center rounded-full bg-[#0a1b30] px-5 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(10,27,48,0.6)] transition hover:bg-[#132944]"
                >
                  <Star className="mr-1.5 h-3.5 w-3.5" />
                  <span>View Repository</span>
                </a>
                <a
                  href={`${REPO_URL}/blob/main/docs/MASTER_PLAN.md`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center rounded-full border border-white/80 bg-white px-5.5 text-[13.5px] font-semibold text-[#07162b] shadow-sm transition hover:bg-[#fafaf8]"
                >
                  Read Master Plan
                </a>
              </div>
            </motion.div>

            {/* Right GitHub Browser Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden rounded-[20px] border border-white/80 bg-white shadow-[0_24px_60px_-20px_rgba(7,22,43,0.22)]"
            >
              {/* Browser Chrome */}
              <div className="flex h-9 items-center justify-between border-b border-[#eceef2] bg-[#fafbfc] px-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <ChevronLeft className="ml-2 h-3.5 w-3.5 text-[#94a3b8]" />
                  <ChevronRight className="h-3.5 w-3.5 text-[#94a3b8]" />
                </div>
                <div className="flex h-5.5 flex-1 max-w-[300px] mx-3 items-center justify-center gap-1 rounded bg-[#eef0f4] px-2 text-[10px] text-[#64748b]">
                  <Lock className="h-2.5 w-2.5 shrink-0" />
                  <span className="truncate">
                    github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool
                  </span>
                </div>
                <Share className="h-3.5 w-3.5 text-[#94a3b8]" />
              </div>

              {/* Repo Body */}
              <div className="p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[13.5px]">
                    <GitHubMark size={18} className="text-[#07162b]" />
                    <span className="text-[#475569]">shivamkumarsingh98</span>
                    <span className="text-[#94a3b8]">/</span>
                    <span className="font-bold text-[#07162b] truncate max-w-[200px]">
                      Product-real-time-desktop-automation-tool
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 rounded-md border border-[#dce1e8] bg-[#f8fafc] px-2.5 py-1 text-[11px] font-medium text-[#1e293b]">
                    Alpha Prototype
                  </div>
                </div>

                <p className="mt-3 text-[12px] leading-[1.5] text-[#475569]">
                  Clean-room, cross-platform desktop automation alpha prototype
                  targeting Windows 10/11 first, with reserved adapter
                  boundaries for macOS and Linux.
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {TOPICS.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#e0f2fe] px-2.5 py-0.5 text-[10.5px] font-medium text-[#0369a1]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* File Table */}
                <div className="mt-4 overflow-hidden rounded-xl border border-[#e5e8ef]">
                  <div className="flex items-center justify-between border-b border-[#e5e8ef] bg-[#f8fafc] px-3.5 py-2 text-[11px]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#07162b]">
                      <GitBranch className="h-3 w-3 text-[#64748b]" />
                      main
                    </span>
                    <span className="text-[#64748b]">
                      Python 3.11+ engine · Windows UIA COM bridge
                    </span>
                  </div>
                  <div className="divide-y divide-[#eef1f5]">
                    {FILES.map((file) => (
                      <div
                        key={file.name}
                        className="grid grid-cols-[155px_1fr] items-center px-3.5 py-2.5 text-[11.5px]"
                      >
                        <span className="flex items-center gap-2 font-medium text-[#07162b] truncate">
                          {file.isFolder ? (
                            <Folder className="h-3.5 w-3.5 shrink-0 text-[#64748b]" />
                          ) : (
                            <FileText className="h-3.5 w-3.5 shrink-0 text-[#64748b]" />
                          )}
                          <span className="truncate">{file.name}</span>
                        </span>
                        <span className="text-[#64748b] truncate">{file.desc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Honest status summary */}
                <p className="mt-4 text-[11px] leading-[1.55] text-[#64748b]">
                  <strong className="text-[#07162b]">Still in progress:</strong>{" "}
                  Native Rust OS adapters (<code>runtime/crates/</code>), macOS
                  SwiftUI placeholder, native tray/overlay GUI (currently
                  Tkinter preview), code signing, and winget-pkgs submission.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom 3 Frosted Cards */}
          <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.title}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-[20px] border border-white/80 bg-white/88 p-5.5 backdrop-blur-md shadow-[0_12px_30px_-18px_rgba(7,22,43,0.16)] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#fff1ed] text-[#ff5a36]">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#f1f3f6] text-[#475569] transition group-hover:bg-[#07162b] group-hover:text-white">
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="mt-6">
                    <h3 className="text-[15.5px] font-bold text-[#07162b]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-[1.5] text-[#5a6778]">
                      {card.desc}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </SkyBackdrop>
    </section>
  );
}
