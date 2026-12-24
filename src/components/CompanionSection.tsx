"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DropIcon, DropVariant } from "./DropIcon";

interface CompanionState {
  id: DropVariant;
  title: string;
  subtitle: string;
  dotColor: string;
}

const STATES: CompanionState[] = [
  {
    id: "idle",
    title: "Idle",
    subtitle: "Follows your cursor",
    dotColor: "#ff5a36",
  },
  {
    id: "listening",
    title: "Listening",
    subtitle: "Rings follow your voice",
    dotColor: "#ff4f2e",
  },
  {
    id: "thinking",
    title: "Thinking",
    subtitle: "Shimmers while it plans",
    dotColor: "#f0856d",
  },
  {
    id: "working",
    title: "Working",
    subtitle: "Flies to the spot and acts",
    dotColor: "#ff4824",
  },
  {
    id: "paused",
    title: "Paused",
    subtitle: "Amber and still. You're in charge",
    dotColor: "#f59e0b",
  },
  {
    id: "error",
    title: "Error",
    subtitle: "Shakes once, with a plain message",
    dotColor: "#d9265b",
  },
  {
    id: "done",
    title: "Done",
    subtitle: "Landed and checked",
    dotColor: "#ff5a36",
  },
];

export function CompanionSection() {
  const [active, setActive] = useState<DropVariant>("thinking");
  const current = STATES.find((s) => s.id === active) ?? STATES[2];

  return (
    <section className="mx-auto max-w-[1160px] px-4 py-20 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-[580px] text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526071]">
          The companion
        </p>
        <h2 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#07162b] sm:text-[46px]">
          Always know what it&apos;s doing
        </h2>
        <p className="mx-auto mt-4 max-w-[470px] text-[15px] leading-[1.6] text-[#5a6778]">
          DeskPilot&apos;s on-screen companion badge glides to where it is about
          to act, and its shape and colour tell you what it is doing at a glance.
        </p>
      </motion.div>

      {/* Split Showcase */}
      <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        {/* Left Giant Drop Stage */}
        <div
          className="relative flex min-h-[380px] sm:min-h-[440px] items-center justify-center overflow-hidden rounded-[28px] p-8"
          style={{
            background:
              "linear-gradient(145deg, #9dbaf2 0%, #c8c8ee 38%, #ebe0e6 68%, #f8c6af 100%)",
          }}
        >
          {/* Soft white ambient radial highlight behind Drop */}
          <div
            className="pointer-events-none absolute h-72 w-72 rounded-full blur-[60px]"
            style={{ background: "rgba(255,255,255,0.45)" }}
          />

          <div className="relative flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, scale: 0.85, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -12 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className={`relative flex items-center justify-center ${
                  active === "error"
                    ? "animate-shake-error"
                    : active === "paused"
                      ? ""
                      : "animate-float-slow"
                }`}
              >
                {active === "listening" && (
                  <>
                    <span className="pointer-events-none absolute h-44 w-44 rounded-full border-2 border-[#ff5a36]/40 animate-pulse-ring" />
                    <span className="pointer-events-none absolute h-44 w-44 rounded-full border-2 border-[#ff5a36]/30 animate-pulse-ring-delay" />
                    <span className="pointer-events-none absolute h-44 w-44 rounded-full border border-[#ff5a36]/20 animate-pulse-ring-delay-2" />
                  </>
                )}

                <DropIcon size={172} variant={active} tilt={0} />
              </motion.div>
            </AnimatePresence>

            {/* Floating shadow beneath drop */}
            <div className="mt-8 h-3 w-28 rounded-full bg-[#e37d62]/35 blur-[6px] animate-float-shadow" />
          </div>

          {/* Bottom floating pill */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/80 bg-white/95 px-4 py-2 text-[12.5px] shadow-[0_10px_28px_-10px_rgba(7,22,43,0.18)]">
            <span
              className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
              style={{ backgroundColor: current.dotColor }}
            />
            <span className="font-bold text-[#07162b]">{current.title}</span>
            <span className="ml-2 text-[#5a6778]">{current.subtitle}</span>
          </div>
        </div>

        {/* Right Interactive State List */}
        <div className="space-y-1.5">
          {STATES.map((state) => {
            const isActive = state.id === active;
            return (
              <button
                key={state.id}
                type="button"
                onClick={() => setActive(state.id)}
                className={`flex w-full items-center gap-4 rounded-[16px] px-4 py-3 text-left transition-all cursor-pointer ${
                  isActive
                    ? "bg-white border border-[#e3e5ea] shadow-[0_12px_28px_-16px_rgba(7,22,43,0.16)]"
                    : "border border-transparent hover:bg-[#f5f4f1]"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f4f1]">
                  <DropIcon size={24} variant={state.id} tilt={0} />
                </span>
                <div>
                  <div
                    className={`text-[14px] font-semibold ${
                      isActive ? "text-[#07162b]" : "text-[#1e293b]"
                    }`}
                  >
                    {state.title}
                  </div>
                  <div className="text-[12.5px] text-[#64748b]">
                    {state.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
