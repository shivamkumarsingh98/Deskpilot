"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Cpu,
  Gauge,
  Globe,
  Layers,
  Minus,
  Monitor,
  MousePointer,
  Shield,
  Tag,
  Target,
  Wrench,
  X,
} from "lucide-react";
import { DropIcon } from "./DropIcon";
import { SkydiveIcon } from "./BrandLogos";

interface CompareRow {
  label: string;
  icon: React.ElementType;
  deskpilot: string;
  skydive: string;
  deskpilotBadge?: "check";
  skydiveBadge?: "cross" | "minus";
}

const ROWS: CompareRow[] = [
  {
    label: "What it is",
    icon: Layers,
    deskpilot: "Windows-first desktop automation agent (Alpha)",
    skydive: "Mode inside the ChatGPT Mac app",
  },
  {
    label: "Price",
    icon: Tag,
    deskpilot: "Free to use with your own API key, or local via Ollama",
    skydive:
      "Comes with ChatGPT Pro ($100, $200 or $500 a month) or a Business Premium seat ($100 a user a month billed yearly, $125 monthly)",
  },
  {
    label: "How much you can use it",
    icon: Gauge,
    deskpilot: "As much as your model provider allows",
    skydive:
      "Draws from ChatGPT and Codex limits. OpenAI estimates about 5 hours a week on Pro 100, 10 on Pro 200, 25 on Pro 500",
  },
  {
    label: "Models",
    icon: Cpu,
    deskpilot:
      "OpenAI-compatible, OpenRouter, Gemini, Anthropic, or local (Ollama + faster-whisper)",
    skydive: "OpenAI's GPT-6 family",
  },
  {
    label: "Source & transparency",
    icon: Code2,
    deskpilot: "Full alpha skeleton inspectable on GitHub",
    skydive: "Closed",
    deskpilotBadge: "check",
    skydiveBadge: "cross",
  },
  {
    label: "Platforms",
    icon: Monitor,
    deskpilot: "Windows 10/11 today. macOS and Linux coming soon",
    skydive: 'macOS. Windows coming "soon"',
  },
  {
    label: "EU, UK, Switzerland",
    icon: Globe,
    deskpilot: "No plan or seat needed",
    skydive: "Pro users excluded at launch; Business Premium only",
    deskpilotBadge: "check",
    skydiveBadge: "minus",
  },
  {
    label: "UI Automation bridge",
    icon: MousePointer,
    deskpilot: "Yes, persistent COM bridge with IsPassword exclusion",
    skydive: "Not stated by OpenAI",
    deskpilotBadge: "check",
    skydiveBadge: "minus",
  },
  {
    label: "Stop it",
    icon: Target,
    deskpilot: "Safety policy engine, consent ledger & instant stop",
    skydive: "Move the mouse, on-screen button, Esc twice, or the shortcut",
  },
  {
    label: "What is kept",
    icon: Shield,
    deskpilot: "Local hash-chained audit logs; redacted failure reports only",
    skydive:
      "Screen images, video and audio not stored; transcripts and action records may be kept for safety reviews",
  },
  {
    label: "Setup",
    icon: Wrench,
    deskpilot: "One-line PowerShell install or DeskPilot-Setup.exe",
    skydive: "Already in the ChatGPT app",
  },
];

const BARS = [
  { label: "DeskPilot", price: "$0", width: "2%", isDeskPilot: true },
  { label: "Pro 100", price: "$100", width: "20%", isDeskPilot: false },
  { label: "Pro 200", price: "$200", width: "40%", isDeskPilot: false },
  { label: "Pro 500", price: "$500", width: "92%", isDeskPilot: false },
];

export function CompareSection() {
  return (
    <section
      id="compare"
      className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* Top Split Header + Bar Chart */}
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526071]">
            Compare
          </p>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#07162b] sm:text-[44px]">
            DeskPilot or
            <br />
            OpenAI Skydive?
          </h2>
          <p className="mt-4 max-w-[380px] text-[15px] leading-[1.6] text-[#5a6778]">
            Both let you talk to your computer and have it act in your apps.
            Here is how they differ.
          </p>
        </motion.div>

        {/* Pricing Comparison Bar Chart Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="rounded-[22px] border border-[#e7e6e2] bg-white p-6 shadow-[0_18px_44px_-24px_rgba(7,22,43,0.14)] sm:p-7"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-[15px] font-bold text-[#07162b]">
              Monthly plan you need before you start
            </h3>
            <span className="text-[11.5px] text-[#7b8798]">
              US dollars a month
            </span>
          </div>

          <div className="relative mt-6 space-y-3.5">
            {/* Vertical dashed gridlines */}
            <div className="pointer-events-none absolute inset-y-0 left-[94px] right-0 grid grid-cols-5">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="border-l border-dashed border-[#e2e5ea]"
                />
              ))}
            </div>

            {BARS.map((bar, idx) => (
              <div
                key={bar.label}
                className="relative z-10 grid grid-cols-[94px_1fr] items-center"
              >
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#475569]">
                  {bar.isDeskPilot ? (
                    <DropIcon size={16} variant="idle" tilt={0} />
                  ) : (
                    <SkydiveIcon size={16} />
                  )}
                  <span>{bar.label}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: bar.width }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.85,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-5 rounded-r-md ${
                      bar.isDeskPilot
                        ? "min-w-[4px] rounded-l-sm bg-[#ff5a36]"
                        : "bg-[#cfd9ee]"
                    }`}
                  />
                  <span
                    className={`text-[13.5px] font-bold ${
                      bar.isDeskPilot ? "text-[#d94826]" : "text-[#07162b]"
                    }`}
                  >
                    {bar.price}
                  </span>
                </div>
              </div>
            ))}

            {/* X-axis labels */}
            <div className="grid grid-cols-[94px_1fr] pt-2 text-[10.5px] text-[#7b8798]">
              <div />
              <div className="flex justify-between pr-6 border-t border-[#eceef2] pt-2">
                <span>$0</span>
                <span>$100</span>
                <span>$200</span>
                <span>$300</span>
                <span>$400</span>
                <span>$500</span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-[11.5px] leading-[1.55] text-[#64748b]">
            Skydive comes with a ChatGPT Pro plan, or a Business Premium seat at
            $100 a user a month billed yearly. DeskPilot has no subscription:
            you pay your own model usage, or nothing with a local model.
          </p>
        </motion.div>
      </div>

      {/* Comparison Table */}
      <div className="mt-14 overflow-x-auto pb-4">
        <div className="min-w-[720px] relative">
          {/* Highlighted DeskPilot Column Frame */}
          <div className="pointer-events-none absolute bottom-0 top-0 left-[29%] w-[35.5%] rounded-[24px] border border-[#ffad99]/80 bg-[#fffaf8]/85 shadow-[0_20px_50px_-24px_rgba(255,90,54,0.22)]" />

          {/* Header Row */}
          <div className="relative z-10 grid grid-cols-[29%_35.5%_35.5%] items-center border-b border-[#e5e4df] pb-5">
            <div />
            <div className="flex items-center justify-between px-6 pt-4">
              <div className="flex items-center gap-3">
                <DropIcon size={30} variant="idle" tilt={0} />
                <div>
                  <div className="text-[16px] font-bold text-[#07162b]">
                    DeskPilot
                  </div>
                  <div className="text-[11.5px] text-[#64748b]">
                    Windows 10/11 · Alpha
                  </div>
                </div>
              </div>
              <span className="rounded-full border border-[#ffc4b5] bg-[#fff1ed] px-2.5 py-0.5 text-[11px] font-semibold text-[#d94826]">
                Alpha
              </span>
            </div>

            <div className="flex items-center gap-3 px-6 pt-4">
              <SkydiveIcon size={30} />
              <div>
                <div className="text-[16px] font-bold text-[#07162b]">
                  Skydive
                </div>
                <div className="text-[11.5px] text-[#64748b]">
                  In the ChatGPT app
                </div>
              </div>
            </div>
          </div>

          {/* Data Rows */}
          <div className="relative z-10 divide-y divide-[#e5e4df]/85">
            {ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <div
                  key={row.label}
                  className="grid grid-cols-[29%_35.5%_35.5%] items-start py-4.5 text-[13px] leading-[1.5]"
                >
                  <div className="flex items-center gap-2.5 pr-4 font-semibold text-[#07162b]">
                    <Icon className="h-4 w-4 shrink-0 text-[#64748b]" />
                    <span>{row.label}</span>
                  </div>

                  <div className="px-6 text-[#1e293b]">
                    <div className="flex items-start gap-2">
                      {row.deskpilotBadge === "check" && (
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#e6f6ec] text-[#15803d]">
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                      )}
                      <span>{row.deskpilot}</span>
                    </div>
                  </div>

                  <div className="px-6 text-[#526071]">
                    <div className="flex items-start gap-2">
                      {row.skydiveBadge === "cross" && (
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#fef2f2] text-[#dc2626]">
                          <X className="h-3 w-3 stroke-[2.5]" />
                        </span>
                      )}
                      {row.skydiveBadge === "minus" && (
                        <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#f1f3f6] text-[#64748b]">
                          <Minus className="h-3 w-3 stroke-[2.5]" />
                        </span>
                      )}
                      <span>{row.skydive}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
