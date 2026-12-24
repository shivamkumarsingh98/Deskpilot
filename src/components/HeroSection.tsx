"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  Mic,
  Plus,
  Settings,
  Share,
  Square,
  CheckCircle2,
  Circle,
  Copy,
  Smile,
  Paperclip,
  Link2,
} from "lucide-react";
import { SkyBackdrop } from "./SkyBackdrop";
import { DropIcon } from "./DropIcon";

const DIRECT_DOWNLOAD_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool/releases/latest/download/DeskPilot-Setup.exe";

type DemoScenario = {
  id: string;
  url: string;
  taskTitle: string;
  voicePrompt: string;
  elapsed: string;
  mode: "Dry-run" | "Background" | "Drive";
  steps: { label: string; time?: string; status: "done" | "active" | "pending" }[];
  dropPos: { x: string; y: string };
};

const SCENARIOS: DemoScenario[] = [
  {
    id: "form",
    url: "riverside-health.example/register",
    taskTitle: "Fill in the form",
    voicePrompt: "Fill in this registration form for me.",
    elapsed: "0:02",
    mode: "Background",
    steps: [
      { label: 'Heard "fill this in"', time: "1.2 s", status: "done" },
      { label: "Typed the name", status: "active" },
      { label: "Typed the date of birth", status: "pending" },
      { label: "Checked the phone field", status: "pending" },
    ],
    dropPos: { x: "30%", y: "88%" },
  },
  {
    id: "email",
    url: "mail.google.com/mail/u/0/#inbox",
    taskTitle: "Reply to Grace",
    voicePrompt: "Reply to Grace at Elm Physio. Tuesday at 10 works.",
    elapsed: "0:04",
    mode: "Background",
    steps: [
      { label: "Clicked Reply", time: "0.4 s", status: "done" },
      { label: "Typed the reply", status: "active" },
      { label: "Press Send", status: "pending" },
      { label: "Checked it was sent", status: "pending" },
    ],
    dropPos: { x: "29%", y: "74%" },
  },
];

export function HeroSection() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [mode, setMode] = useState<"Dry-run" | "Background" | "Drive">("Background");

  useEffect(() => {
    const timer = setInterval(() => {
      setScenarioIdx((prev) => (prev + 1) % SCENARIOS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const current = SCENARIOS[scenarioIdx];

  return (
    <section className="mx-auto max-w-[1320px] px-3 pb-6 pt-1 sm:px-6 lg:px-8">
      <SkyBackdrop
        variant="hero"
        className="rounded-[28px] px-4 pt-16 sm:px-8 sm:pt-20 md:px-12 lg:pt-22 shadow-[0_1px_0_rgba(7,22,43,0.04)]"
      >
        {/* Floating hero DeskPilot emblem + dotted arc trail */}
        <div className="pointer-events-none absolute right-[8%] top-[14%] hidden md:block lg:right-[15%] lg:top-[16%]">
          <svg
            width="130"
            height="120"
            viewBox="0 0 130 120"
            fill="none"
            className="absolute -right-14 top-10 opacity-65"
          >
            <path
              d="M12 10 C 48 22, 68 62, 108 106"
              stroke="#FF6340"
              strokeWidth="2.4"
              className="trail-dots"
            />
          </svg>
          <div className="animate-float-slow">
            <DropIcon size={104} variant="idle" tilt={-10} />
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 mx-auto max-w-[720px] text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="text-[48px] font-bold leading-[1.03] tracking-[-0.04em] text-[#07162b] sm:text-[64px] lg:text-[74px]"
          >
            Talk. It clicks.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-[490px] text-[15.5px] leading-[1.55] text-[#26364b] sm:text-[17px]"
          >
            The real-time AI desktop automation agent for Windows 10/11. Say it,
            and it clicks, types and scrolls for you.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href={DIRECT_DOWNLOAD_URL}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#0a1b30] px-7 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(10,27,48,0.65)] transition hover:bg-[#132944] hover:-translate-y-0.5 active:translate-y-0"
            >
              <ArrowDown className="h-4 w-4" />
              <span>Download for Windows</span>
            </a>
            <span className="text-[12.5px] font-medium text-[#2c3e55]">
              Windows 10/11 · macOS &amp; Linux coming soon
            </span>
          </motion.div>
        </div>

        {/* Interactive Desktop Demo Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-[1000px] pb-10 sm:mt-16"
        >
          <div className="glass-frame rounded-[22px] p-2 sm:p-2.5">
            {/* Simulated Windows Task/Menu Bar */}
            <div className="flex items-center justify-between px-3 py-1.5 text-[11px] font-medium text-[#1b293b]/85">
              <div className="flex items-center gap-4">
                <span className="font-semibold text-[#07162b]">Edge</span>
                <span className="hidden sm:inline">File</span>
                <span className="hidden sm:inline">Edit</span>
                <span className="hidden sm:inline">View</span>
                <span className="hidden md:inline">History</span>
                <span className="hidden md:inline">Favorites</span>
                <span className="hidden lg:inline">Window</span>
                <span className="hidden lg:inline">Help</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5">
                  <DropIcon size={14} variant="idle" tilt={0} />
                  <span className="hidden sm:inline text-[#324358]">
                    Windows UIA · Local STT
                  </span>
                </span>
                <span className="text-[#324358]">Thu 24 Dec 12:30</span>
              </div>
            </div>

            {/* Split Workspace: Browser + DeskPilot Panel */}
            <div className="mt-1 grid grid-cols-1 gap-2.5 lg:grid-cols-[1fr_308px]">
              {/* Left Browser Window */}
              <div className="relative overflow-hidden rounded-[16px] border border-[#e3e5ea] bg-white shadow-[0_12px_30px_-14px_rgba(7,22,43,0.14)]">
                {/* Browser chrome */}
                <div className="flex h-10 items-center justify-between border-b border-[#eceef2] bg-[#fafbfc] px-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                    <div className="ml-3 hidden items-center gap-1 text-[#9aa5b4] sm:flex">
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <ChevronRight className="h-3.5 w-3.5" />
                    </div>
                  </div>
                  <div className="flex h-6 min-w-[160px] flex-1 max-w-[330px] mx-3 items-center justify-center gap-1.5 rounded-md bg-[#f0f2f5] px-2.5 text-[11px] text-[#5a6778]">
                    <Lock className="h-2.5 w-2.5 shrink-0" />
                    <span className="truncate">{current.url}</span>
                  </div>
                  <div className="hidden items-center gap-2 text-[#8c96a6] sm:flex">
                    <Share className="h-3.5 w-3.5" />
                    <Plus className="h-3.5 w-3.5" />
                    <Copy className="h-3 w-3" />
                  </div>
                </div>

                {/* Browser Page Content (Animated Swap) */}
                <div className="relative min-h-[340px] bg-white p-5 sm:p-7">
                  <AnimatePresence mode="wait">
                    {scenarioIdx === 0 ? (
                      <motion.div
                        key="form"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35 }}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0f5132] text-white text-xs font-bold">
                              +
                            </span>
                            <span className="text-[13.5px] font-semibold text-[#07162b]">
                              Riverside Health
                            </span>
                          </div>
                          <span className="text-[12px] text-[#64748b]">Help</span>
                        </div>

                        <h3 className="mt-5 text-[22px] font-bold tracking-[-0.025em] text-[#07162b]">
                          New patient registration
                        </h3>
                        <p className="mt-1 text-[12px] text-[#64748b]">
                          Step 1 of 3 · About you
                        </p>

                        <div className="mt-3 h-1 w-full rounded-full bg-[#e9edf2]">
                          <motion.div
                            initial={{ width: "20%" }}
                            animate={{ width: "36%" }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className="h-full rounded-full bg-[#0f5132]"
                          />
                        </div>

                        <div className="mt-5 space-y-4">
                          <div>
                            <label className="text-[12px] font-medium text-[#2c3b4f]">
                              Full name
                            </label>
                            <div className="mt-1.5 flex h-10 items-center rounded-lg border border-[#d6dbe2] bg-white px-3 text-[12.5px] text-[#94a3b8]">
                              <motion.span
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="text-[#07162b]"
                              >
                                Maya Patel
                                <span className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-[#ff5a36] align-middle" />
                              </motion.span>
                            </div>
                          </div>

                          <div>
                            <label className="text-[12px] font-medium text-[#2c3b4f]">
                              Date of birth
                            </label>
                            <div className="mt-1.5 flex h-10 items-center rounded-lg border border-[#e3e7ed] bg-[#fafbfc] px-3 text-[12.5px] text-[#94a3b8]">
                              DD / MM / YYYY
                            </div>
                          </div>

                          <div>
                            <label className="text-[12px] font-medium text-[#2c3b4f]">
                              Phone number
                            </label>
                            <div className="mt-1.5 flex h-10 items-center rounded-lg border border-[#e3e7ed] bg-[#fafbfc] px-3 text-[12.5px] text-[#94a3b8]">
                              +44 7700 900123
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="email"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.35 }}
                        className="flex h-full flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between border-b border-[#edf0f5] pb-3">
                            <div>
                              <h3 className="text-[17px] font-bold text-[#07162b]">
                                Elm Physio · Follow-up session
                              </h3>
                              <p className="text-[12px] text-[#64748b]">
                                Grace Mwangi &lt;grace@elmphysio.example&gt;
                              </p>
                            </div>
                            <span className="text-[11px] text-[#94a3b8]">
                              9:24 AM
                            </span>
                          </div>
                          <p className="text-[13px] leading-relaxed text-[#475569]">
                            Hi there — we have an opening on Tuesday at 10:00 AM
                            or Thursday at 2:30 PM. Let me know which slot works
                            best and I will confirm your booking.
                          </p>
                        </div>

                        {/* Reply composer card */}
                        <div className="mt-8 rounded-[14px] border border-[#dce1e8] bg-white p-4 shadow-[0_8px_22px_-12px_rgba(7,22,43,0.14)]">
                          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#f1f5f9] px-2.5 py-0.5 text-[11px] font-medium text-[#334155]">
                            ↩ Grace Mwangi
                          </div>
                          <p className="mt-3 text-[13.5px] font-medium text-[#07162b]">
                            Tuesday at 10
                            <span className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-[#ff5a36] align-middle" />
                          </p>
                          <div className="mt-4 flex items-center gap-3">
                            <span className="rounded-full bg-[#1a73e8] px-4 py-1.5 text-[12px] font-semibold text-white">
                              Send
                            </span>
                            <span className="text-[12px] font-semibold text-[#64748b]">
                              T
                            </span>
                            <Paperclip className="h-3.5 w-3.5 text-[#64748b]" />
                            <Link2 className="h-3.5 w-3.5 text-[#64748b]" />
                            <Smile className="h-3.5 w-3.5 text-[#64748b]" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Animated flying DeskPilot badge inside browser */}
                  <motion.div
                    animate={{
                      left: current.dropPos.x,
                      top: current.dropPos.y,
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                    className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
                  >
                    <DropIcon size={34} variant="working" tilt={0} />
                  </motion.div>
                </div>

                {/* Floating Voice Prompt Pill */}
                <motion.div
                  key={`voice-${current.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mx-4 mb-3 flex items-center gap-2 rounded-full border border-[#e7e8ec] bg-white px-3.5 py-2 shadow-[0_10px_24px_-10px_rgba(7,22,43,0.18)] w-fit max-w-[92%]"
                >
                  <span className="flex items-center gap-[2px]">
                    <span className="h-2.5 w-[2.5px] rounded-full bg-[#ff5a36]" />
                    <span className="h-3.5 w-[2.5px] rounded-full bg-[#ff5a36]" />
                    <span className="h-2 w-[2.5px] rounded-full bg-[#ff5a36]" />
                    <span className="h-3 w-[2.5px] rounded-full bg-[#ff5a36]" />
                  </span>
                  <span className="truncate text-[12px] font-medium text-[#1e293b]">
                    {current.voicePrompt}
                  </span>
                </motion.div>
              </div>

              {/* Right DeskPilot Companion Panel */}
              <div className="flex flex-col rounded-[16px] border border-[#e5e7eb] bg-[#fcfcfd] p-3.5 shadow-[0_12px_30px_-14px_rgba(7,22,43,0.12)]">
                {/* Panel header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <DropIcon size={20} variant="idle" tilt={0} />
                    <span className="text-[13px] font-bold text-[#07162b]">
                      DeskPilot
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#5a6778]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5a36] animate-pulse" />
                      Working
                    </span>
                    <Settings className="h-3.5 w-3.5 text-[#94a3b8]" />
                  </div>
                </div>

                {/* Ask bar */}
                <div className="mt-3 flex items-center justify-between rounded-full border border-[#e4e6eb] bg-white px-2 py-1.5 shadow-xs">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#ff5a36]/40 bg-[#fff2ee] text-[#ff5a36]">
                      <Mic className="h-3 w-3" />
                    </span>
                    <span className="text-[11.5px] text-[#64748b]">
                      Ask DeskPilot to do something
                    </span>
                  </div>
                  <kbd className="rounded bg-[#f1f3f6] px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-[#64748b]">
                    deskpilot
                  </kbd>
                </div>

                {/* Mode segmented switch */}
                <div className="mt-3 grid grid-cols-3 rounded-lg bg-[#f1f2f5] p-1 text-[11px] font-medium">
                  {(["Dry-run", "Background", "Drive"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMode(m)}
                      className={`rounded-md py-1.5 transition cursor-pointer ${
                        mode === m
                          ? "bg-white text-[#07162b] shadow-xs"
                          : "text-[#64748b] hover:text-[#07162b]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-[10.5px] text-[#7c8798]">
                  {mode === "Dry-run"
                    ? "Shows the plan first. Nothing clicks until you approve."
                    : mode === "Background"
                      ? "Uses Windows UI Automation COM bridge inside target apps."
                      : "Takes your pointer briefly. Your input stops it instantly."}
                </p>

                {/* Now log card */}
                <div className="mt-3 flex-1 rounded-[12px] border border-[#e8eaef] bg-white p-3.5">
                  <div className="text-[10.5px] font-medium text-[#94a3b8]">
                    Now
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#07162b]">
                      {current.taskTitle}
                    </span>
                    <div className="flex items-center gap-2 text-[10.5px]">
                      <span className="font-mono text-[#94a3b8]">
                        {current.elapsed}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-[#fef2f2] px-1.5 py-0.5 font-semibold text-[#dc2626]">
                        <Square className="h-2 w-2 fill-current" />
                        Stop
                      </span>
                    </div>
                  </div>

                  <div className="mt-3.5 space-y-2.5">
                    {current.steps.map((step, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between text-[11.5px]"
                      >
                        <div className="flex items-center gap-2">
                          {step.status === "done" ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#f97352]" />
                          ) : step.status === "active" ? (
                            <span className="h-3.5 w-3.5 shrink-0 rounded-full border-2 border-[#f59e0b] border-t-transparent animate-spin-slow" />
                          ) : (
                            <Circle className="h-3.5 w-3.5 shrink-0 text-[#cbd5e1]" />
                          )}
                          <span
                            className={
                              step.status === "active"
                                ? "font-semibold text-[#07162b]"
                                : step.status === "done"
                                  ? "text-[#475569]"
                                  : "text-[#94a3b8]"
                            }
                          >
                            {step.label}
                          </span>
                        </div>
                        {step.time && (
                          <span className="font-mono text-[10.5px] text-[#94a3b8]">
                            {step.time}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Demo Caption */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 pb-1.5 pt-3 text-[11.5px] text-[#526071]">
              <span>
                Example with made-up data: DeskPilot answers an email, finds a
                video, opens a recipe and fills in a form on Windows 10/11.
              </span>
              <div className="flex items-center gap-1.5">
                {SCENARIOS.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setScenarioIdx(idx)}
                    aria-label={`Preview scenario ${s.id}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      scenarioIdx === idx
                        ? "w-5 bg-[#ff5a36]"
                        : "w-1.5 bg-[#07162b]/20 hover:bg-[#07162b]/40"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </SkyBackdrop>
    </section>
  );
}
