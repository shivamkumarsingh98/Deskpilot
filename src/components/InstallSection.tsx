"use client";

import React, { useState } from "react";
import { ArrowDown, Check, Copy, ExternalLink, Star } from "lucide-react";
import { SkyBackdrop } from "./SkyBackdrop";
import { DropIcon } from "./DropIcon";

const REPO_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool";
const RELEASES_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool/releases/latest";
const DIRECT_DOWNLOAD_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool/releases/latest/download/DeskPilot-Setup.exe";

const PS_CMD =
  "irm https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool/releases/latest/download/install.ps1 | iex";

const USAGE_CMD = `# 1. First-time setup (API key, Whisper model, mic test)
deskpilot setup

# 2. Start DeskPilot (engine + hands-free voice)
deskpilot run

# Check status or preview redacted failure report
deskpilot doctor
deskpilot report`;

export function InstallSection() {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 1800);
  };

  return (
    <section id="install" className="w-full scroll-mt-28">
      <SkyBackdrop variant="install" className="px-4 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto max-w-[820px] text-center">
          {/* Halo DeskPilot badge */}
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-white/60 bg-white/30 backdrop-blur-sm shadow-[0_12px_36px_-10px_rgba(255,90,54,0.28)]">
            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/45">
              <DropIcon size={50} variant="done" tilt={0} />
            </div>
          </div>

          <h2 className="mt-7 text-[36px] font-bold leading-[1.08] tracking-[-0.035em] text-[#07162b] sm:text-[48px]">
            Your Windows PC, by voice.
          </h2>
          <p className="mt-3 text-[15.5px] text-[#35465c]">
            Quick install on Windows 10/11 — no Python or Git needed. macOS &amp;
            Linux coming soon.
          </p>

          {/* 3 Install Cards Grid */}
          <div className="mt-10 grid grid-cols-1 gap-4 text-left md:grid-cols-2">
            {/* Option 2: Direct Installer Download */}
            <div className="flex flex-col justify-between rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_20px_48px_-20px_rgba(7,22,43,0.16)]">
              <div>
                <h3 className="text-[15px] font-bold text-[#07162b]">
                  Option 2 — Direct Installer Download
                </h3>
                <a
                  href={DIRECT_DOWNLOAD_URL}
                  className="mt-4 inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#0a1b30] px-6 text-[13.5px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(10,27,48,0.6)] transition hover:bg-[#132944]"
                >
                  <ArrowDown className="h-4 w-4" />
                  <span>Download DeskPilot-Setup.exe</span>
                </a>
                <a
                  href={RELEASES_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-medium text-[#3b6ff5] hover:underline"
                >
                  View Latest GitHub Release
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <p className="mt-5 text-[11.5px] leading-[1.55] text-[#64748b]">
                Double-click to install. After submitting to{" "}
                <code className="font-mono text-[#334155]">
                  microsoft/winget-pkgs
                </code>
                , this will also support{" "}
                <code className="font-mono text-[#334155]">
                  winget install DeskPilot
                </code>
                .
              </p>
            </div>

            {/* Option 1: One-Line PowerShell Install */}
            <div className="flex flex-col justify-between rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_20px_48px_-20px_rgba(7,22,43,0.16)]">
              <div>
                <h3 className="text-[15px] font-bold text-[#07162b]">
                  Option 1 — One-Line PowerShell Install
                </h3>
                <div className="mt-4 overflow-hidden rounded-xl bg-[#07162b] p-3.5 font-mono text-[11.5px] leading-[1.6] text-[#e2e8f0]">
                  <div className="mb-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy("ps", PS_CMD)}
                      className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-sans font-medium text-white transition hover:bg-white/20 cursor-pointer"
                    >
                      {copied === "ps" ? (
                        <>
                          <Check className="h-3 w-3 text-[#48D189]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <div className="overflow-x-auto whitespace-pre">{PS_CMD}</div>
                </div>
              </div>
              <p className="mt-5 text-[11.5px] leading-[1.55] text-[#64748b]">
                Open PowerShell and run the command above. No Python or Git
                required.
              </p>
            </div>

            {/* Card 3: Usage After Install */}
            <div className="md:col-span-2 flex flex-col justify-between rounded-[22px] border border-white/80 bg-white/95 p-6 shadow-[0_20px_48px_-20px_rgba(7,22,43,0.16)]">
              <div>
                <h3 className="text-[15px] font-bold text-[#07162b]">
                  Usage (After Install)
                </h3>
                <div className="mt-4 overflow-hidden rounded-xl bg-[#07162b] p-3.5 font-mono text-[11.5px] leading-[1.6] text-[#e2e8f0]">
                  <div className="mb-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy("usage", USAGE_CMD)}
                      className="inline-flex items-center gap-1 rounded-md border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-sans font-medium text-white transition hover:bg-white/20 cursor-pointer"
                    >
                      {copied === "usage" ? (
                        <>
                          <Check className="h-3 w-3 text-[#48D189]" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="overflow-x-auto whitespace-pre font-mono">
                    {USAGE_CMD}
                  </pre>
                </div>
              </div>
              <p className="mt-4 text-[11.5px] leading-[1.55] text-[#64748b]">
                Uninstall anytime from Windows Settings → Apps → Installed apps
                → DeskPilot. Optional cleanup:{" "}
                <code className="font-mono text-[#334155]">
                  Remove-Item -Recurse -Force &quot;$env:USERPROFILE\.deskpilot&quot;
                </code>
              </p>
            </div>
          </div>

          <p className="mt-9 text-[12.5px] font-medium text-[#1f2f46]">
            Dependencies: Python stdlib (&gt;=3.11) core · Optional extras:{" "}
            <span className="font-mono">pillow</span>,{" "}
            <span className="font-mono">faster-whisper</span>,{" "}
            <span className="font-mono">numpy</span>,{" "}
            <span className="font-mono">cryptography</span>.
          </p>

          <div className="mt-5 flex justify-center">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center rounded-full border border-white/80 bg-white px-5 text-[13.5px] font-semibold text-[#07162b] shadow-[0_12px_28px_-12px_rgba(7,22,43,0.18)] transition hover:bg-[#fafaf8]"
            >
              <Star className="mr-1.5 h-3.5 w-3.5 text-[#3c4a5c]" />
              <span>Star on GitHub</span>
            </a>
          </div>
        </div>
      </SkyBackdrop>
    </section>
  );
}
