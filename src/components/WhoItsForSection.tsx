"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Volume2, Sparkles, Monitor, ShieldCheck, Heart } from "lucide-react";

interface Slide {
  id: string;
  title: string;
  desc: string;
  quote: string;
  tags: string[];
  accentBg: string;
  portraitLabel: string;
  icon: React.ElementType;
}

const SLIDES: Slide[] = [
  {
    id: "mobility",
    title: "Hands-free control",
    desc: "Skip tiring mouse movements and keyboard shortcuts. DeskPilot executes multi-step workflows from natural speech on Windows.",
    quote: "Say the goal once. Watch it unfold.",
    tags: ["Hands-free", "Background mode"],
    accentBg: "linear-gradient(135deg, #2d3f5a 0%, #6885b3 100%)",
    portraitLabel: "Accessible desktop workflows",
    icon: Sparkles,
  },
  {
    id: "typing",
    title: "Write without strain",
    desc: "Dictate long emails, forms, and notes straight into any Windows app while keeping your hands rested.",
    quote: "Reply in full sentences without typing.",
    tags: ["Voice dictation", "Any app"],
    accentBg: "linear-gradient(135deg, #4b5563 0%, #9ca3af 100%)",
    portraitLabel: "Ergonomic voice typing",
    icon: Monitor,
  },
  {
    id: "appointments",
    title: "Book appointments by voice",
    desc: "Ask for the slot you want. DeskPilot opens the booking page or Calendar, picks the day and time and fills in your details. Turn on Speak replies and every answer is read out loud.",
    quote: "Ask for Thursday at 3:30. Hear it done.",
    tags: ["Voice input", "Spoken replies"],
    accentBg: "linear-gradient(135deg, #b83b28 0%, #f09d7e 55%, #f6e7df 100%)",
    portraitLabel: "Voice booking assistant",
    icon: Mic,
  },
  {
    id: "privacy",
    title: "Private by design",
    desc: "Keep sensitive work local with Ollama or LM Studio, and stay protected with strict IsPassword exclusion.",
    quote: "Your screen stays yours.",
    tags: ["Local models", "Zero telemetry"],
    accentBg: "linear-gradient(135deg, #334155 0%, #7c8aa5 100%)",
    portraitLabel: "Privacy-first control",
    icon: ShieldCheck,
  },
  {
    id: "seniors",
    title: "Made for loved ones",
    desc: "Help family members navigate websites, find photos, and call friends with simple everyday words.",
    quote: "Computers that speak plain language.",
    tags: ["Spoken replies", "Clear guidance"],
    accentBg: "linear-gradient(135deg, #0f766e 0%, #6ee7b7 100%)",
    portraitLabel: "Friendly everyday help",
    icon: Heart,
  },
];

export function WhoItsForSection() {
  const [activeIdx, setActiveIdx] = useState(2);
  const current = SLIDES[activeIdx];

  const getIndex = (offset: number) =>
    (activeIdx + offset + SLIDES.length) % SLIDES.length;

  return (
    <section
      id="who-its-for"
      className="relative scroll-mt-28 overflow-hidden py-24 sm:py-28"
      style={{
        background:
          "linear-gradient(180deg, #98b4ee 0%, #b5bef0 38%, #decde8 68%, #f8e5d8 100%)",
      }}
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-[580px] text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#283a54]">
            Who it&apos;s for
          </p>
          <h2 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#07162b] sm:text-[46px]">
            Built so everyone
            <br />
            can use a computer.
          </h2>
          <p className="mx-auto mt-4 max-w-[460px] text-[15px] leading-[1.6] text-[#2a3b52]">
            A mouse and keyboard are not the only way to use a computer.
            DeskPilot lets you tell your Windows PC what to do and watch it
            happen, so you decide what gets done and when.
          </p>
        </motion.div>

        {/* Signature Connected Pill-Strip Carousel */}
        <div className="mt-14 flex items-center justify-center gap-0">
          {/* Far Left Strip */}
          <button
            type="button"
            onClick={() => setActiveIdx(getIndex(-2))}
            aria-label={SLIDES[getIndex(-2)].title}
            className="hidden h-[138px] w-[42px] shrink-0 overflow-hidden rounded-[22px] border-[5px] border-white shadow-[0_12px_30px_-14px_rgba(7,22,43,0.22)] transition hover:scale-105 md:block cursor-pointer"
            style={{ background: SLIDES[getIndex(-2)].accentBg }}
          />
          <div className="hidden h-2.5 w-3 bg-white md:block" />

          {/* Near Left Strip */}
          <button
            type="button"
            onClick={() => setActiveIdx(getIndex(-1))}
            aria-label={SLIDES[getIndex(-1)].title}
            className="hidden h-[210px] w-[62px] shrink-0 overflow-hidden rounded-[28px] border-[6px] border-white shadow-[0_16px_36px_-16px_rgba(7,22,43,0.22)] transition hover:scale-105 sm:block cursor-pointer"
            style={{ background: SLIDES[getIndex(-1)].accentBg }}
          />
          <div className="hidden h-3 w-3.5 bg-white sm:block" />

          {/* Active Center Card */}
          <div className="w-full max-w-[540px] overflow-hidden rounded-[28px] border-[8px] border-white bg-white shadow-[0_26px_64px_-22px_rgba(7,22,43,0.25)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 gap-5 sm:grid-cols-[1.05fr_1fr]"
              >
                {/* Text side */}
                <div className="flex flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-[#07162b]">
                      {current.title}
                    </h3>
                    <p className="mt-3 text-[12px] leading-[1.6] text-[#5a6778]">
                      {current.desc}
                    </p>
                  </div>

                  <div className="mt-8">
                    <p className="font-serif text-[16px] leading-[1.3] text-[#07162b]">
                      {current.quote}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {current.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#f3f4f6] px-2.5 py-1 text-[10.5px] font-medium text-[#475569]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Editorial visual card */}
                <div
                  className="relative flex min-h-[260px] flex-col items-center justify-end overflow-hidden rounded-[20px] p-5 text-white sm:min-h-[320px]"
                  style={{ background: current.accentBg }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                  <div className="relative z-10 flex w-full items-center justify-between rounded-2xl border border-white/25 bg-white/15 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#07162b]">
                        {React.createElement(current.icon, {
                          className: "h-4 w-4",
                        })}
                      </span>
                      <div className="text-left">
                        <div className="text-[11.5px] font-semibold">
                          {current.portraitLabel}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] text-white/80">
                          <Volume2 className="h-2.5 w-2.5" /> Voice enabled
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="hidden h-3 w-3.5 bg-white sm:block" />
          {/* Near Right Strip */}
          <button
            type="button"
            onClick={() => setActiveIdx(getIndex(1))}
            aria-label={SLIDES[getIndex(1)].title}
            className="hidden h-[210px] w-[62px] shrink-0 overflow-hidden rounded-[28px] border-[6px] border-white shadow-[0_16px_36px_-16px_rgba(7,22,43,0.22)] transition hover:scale-105 sm:block cursor-pointer"
            style={{ background: SLIDES[getIndex(1)].accentBg }}
          />
          <div className="hidden h-2.5 w-3 bg-white md:block" />

          {/* Far Right Strip */}
          <button
            type="button"
            onClick={() => setActiveIdx(getIndex(2))}
            aria-label={SLIDES[getIndex(2)].title}
            className="hidden h-[138px] w-[42px] shrink-0 overflow-hidden rounded-[22px] border-[5px] border-white shadow-[0_12px_30px_-14px_rgba(7,22,43,0.22)] transition hover:scale-105 md:block cursor-pointer"
            style={{ background: SLIDES[getIndex(2)].accentBg }}
          />
        </div>

        {/* Pagination Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`Go to slide ${idx + 1}: ${s.title}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIdx
                  ? "w-7 bg-[#ff5a36]"
                  : "w-1.5 bg-[#07162b]/25 hover:bg-[#07162b]/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
