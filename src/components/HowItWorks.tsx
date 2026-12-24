"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  ListChecks,
  MousePointerClick,
  Square,
  Zap,
} from "lucide-react";
import { DropIcon, DropVariant } from "./DropIcon";
import { GitHubMark } from "./BrandLogos";

const REPO_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool";

interface StepData {
  id: string;
  title: string;
  desc: string;
  variant: DropVariant;
}

const STEPS: StepData[] = [
  {
    id: "talk",
    title: "Talk",
    desc: "Speak hands-free with offline faster-whisper or whisper.cpp voice control. Fuzzy STT resolves your command.",
    variant: "listening",
  },
  {
    id: "sees",
    title: "It sees",
    desc: "Multi-monitor virtual desktop capture + persistent Windows UI Automation COM bridge (with strict IsPassword exclusion).",
    variant: "thinking",
  },
  {
    id: "acts",
    title: "It acts",
    desc: "Zero-LLM fast router runs instant commands locally; SSE streaming handles complex multi-step actions with failover.",
    variant: "working",
  },
  {
    id: "charge",
    title: "You stay in charge",
    desc: "Safety policy engine, consent ledger, hash-chained audit logs, and Ed25519 manifest verification guard every step.",
    variant: "paused",
  },
];

export function HowItWorks() {
  const [activeId, setActiveId] = useState<string>("acts");

  return (
    <section
      id="how-it-works"
      className="mx-auto max-w-[1320px] scroll-mt-28 px-3 py-20 sm:px-6 lg:px-8"
    >
      <div className="rounded-[28px] bg-[#f6f5f2] px-5 py-16 sm:px-10 sm:py-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-[600px] text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526071]">
            How it works
          </p>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#07162b] sm:text-[46px]">
            From your voice to
            <br />a click, in four steps
          </h2>
          <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.6] text-[#5a6778]">
            You talk. DeskPilot watches your Windows screen, acts in your apps,
            and checks with you before anything sensitive.
          </p>
          <div className="mt-7">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0a1b30] px-5.5 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-10px_rgba(10,27,48,0.6)] transition hover:bg-[#132944]"
            >
              <GitHubMark size={16} />
              <span>View on GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* 4 Interactive Cards Row */}
        <div className="mt-14 flex flex-col gap-4 lg:flex-row lg:items-stretch">
          {STEPS.map((step) => {
            const isActive = activeId === step.id;
            return (
              <motion.button
                layout
                key={step.id}
                type="button"
                onClick={() => setActiveId(step.id)}
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-[24px] bg-white text-left transition-shadow ${
                  isActive
                    ? "lg:flex-[1.95] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(7,22,43,0.16)] ring-1 ring-black/[0.04]"
                    : "lg:flex-1 p-6 shadow-[0_6px_18px_-14px_rgba(7,22,43,0.1)] hover:shadow-[0_12px_28px_-14px_rgba(7,22,43,0.15)]"
                } min-h-[340px] sm:min-h-[370px] cursor-pointer`}
              >
                {/* Bottom ambient glow for active vs inactive */}
                {isActive ? (
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%]"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(132,168,248,0.38) 0%, rgba(226,214,244,0.22) 48%, rgba(255,168,136,0.44) 100%)",
                    }}
                  />
                ) : (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] overflow-hidden">
                    <div
                      className="absolute -bottom-16 -left-10 h-52 w-48 rounded-full blur-[22px]"
                      style={{ background: "rgba(182, 194, 240, 0.36)" }}
                    />
                    <div
                      className="absolute -bottom-16 -right-10 h-52 w-48 rounded-full blur-[22px]"
                      style={{ background: "rgba(255, 192, 165, 0.36)" }}
                    />
                  </div>
                )}

                {/* Top copy */}
                <div className="relative z-10">
                  <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#07162b]">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-[340px] text-[13px] leading-[1.55] text-[#5a6778]">
                    {step.desc}
                  </p>

                  {/* Expanded bullets when "It acts" is active */}
                  {isActive && step.id === "acts" && (
                    <div className="mt-5 space-y-2.5 text-[12.5px] font-medium text-[#2c3b4f]">
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#e9f0ff] text-[#3b6ff5]">
                          <MousePointerClick className="h-3.5 w-3.5" />
                        </span>
                        <span>Open, close_app, scroll, click, type, shortcuts</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#fff1eb] text-[#ff5a36]">
                          <Zap className="h-3.5 w-3.5" />
                        </span>
                        <span>
                          Zero-LLM fast router runs instant actions first
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f3efff] text-[#7c5cf6]">
                          <ListChecks className="h-3.5 w-3.5" />
                        </span>
                        <span>Every step recorded in hash-chained audit logs</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Visual */}
                <div className="relative z-10 mt-8 flex items-end justify-center">
                  {isActive && step.id === "acts" ? (
                    <div className="w-full rounded-[16px] border border-white/80 bg-white/95 p-4 shadow-[0_14px_30px_-14px_rgba(7,22,43,0.16)]">
                      <div className="text-[10px] font-medium text-[#94a3b8]">
                        Now
                      </div>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-[13px] font-bold text-[#07162b]">
                          deskpilot run
                        </span>
                        <div className="flex items-center gap-2 text-[10.5px]">
                          <span className="font-mono text-[#94a3b8]">0:03</span>
                          <span className="inline-flex items-center gap-1 rounded bg-[#fef2f2] px-1.5 py-0.5 font-semibold text-[#dc2626]">
                            <Square className="h-2 w-2 fill-current" />
                            Stop
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 space-y-2 text-[11.5px]">
                        <div className="flex items-center justify-between text-[#475569]">
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#f97352]" />
                            Mutual HMAC handshake verified
                          </span>
                          <span className="font-mono text-[10px] text-[#94a3b8]">
                            0.1 s
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[#475569]">
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#f97352]" />
                            UIA COM bridge warmed up
                          </span>
                          <span className="font-mono text-[10px] text-[#94a3b8]">
                            0.4 s
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[#475569]">
                          <span className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#f97352]" />
                            Fast-routed &quot;open notepad&quot;
                          </span>
                          <span className="font-mono text-[10px] text-[#94a3b8]">
                            0.2 s
                          </span>
                        </div>
                        <div className="flex items-center justify-between font-semibold text-[#07162b]">
                          <span className="flex items-center gap-2">
                            <span className="h-3.5 w-3.5 rounded-full border-2 border-[#f59e0b] border-t-transparent animate-spin-slow" />
                            Listening via Whisper
                          </span>
                          <span className="font-mono text-[10px] text-[#d97706]">
                            live
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[#94a3b8]">
                          <span className="flex items-center gap-2">
                            <Circle className="h-3.5 w-3.5 text-[#cbd5e1]" />
                            Check policy &amp; consent ledger
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative flex h-24 w-24 items-center justify-center">
                      {step.variant === "listening" && (
                        <>
                          <span className="absolute h-16 w-16 rounded-full border border-[#ff5a36]/35 animate-pulse-ring" />
                          <span className="absolute h-16 w-16 rounded-full border border-[#ff5a36]/25 animate-pulse-ring-delay" />
                        </>
                      )}
                      <DropIcon
                        size={isActive ? 74 : 56}
                        variant={step.variant}
                        tilt={0}
                      />
                    </div>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
