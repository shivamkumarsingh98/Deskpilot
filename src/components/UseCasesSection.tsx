"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  ClipboardCheck,
  Folder,
  HelpCircle,
  Lock,
  Mail,
  MessageCircle,
  Play,
  Search,
  Settings,
  Star,
  Clock,
  Send,
  FileText,
  ChevronLeft,
  ChevronRight,
  Share,
  Plus,
  Copy,
} from "lucide-react";
import { DropIcon } from "./DropIcon";

interface UseCase {
  id: string;
  title: string;
  desc: string;
  icon: React.ElementType;
  voicePrompt: string;
  statusPill: string;
  stepLabel: string;
}

const USE_CASES: UseCase[] = [
  {
    id: "email",
    title: "Answer email",
    desc: "Say who to reply to and what to say. It writes the reply and asks before it sends.",
    icon: Mail,
    voicePrompt: "Reply to Theo: Saturday works, see you at 7.",
    statusPill: "Opened Theo's email",
    stepLabel: "2 of 5",
  },
  {
    id: "video",
    title: "Find a lecture or video",
    desc: "Describe what you want to watch and DeskPilot opens your browser, searches, and plays the right talk.",
    icon: Play,
    voicePrompt: "Find the MIT lecture on linear algebra eigenvectors.",
    statusPill: "Found 3 matching lectures",
    stepLabel: "2 of 3",
  },
  {
    id: "book",
    title: "Book appointments",
    desc: "Ask for a slot by voice. DeskPilot navigates the booking page, selects the date and fills your details.",
    icon: ClipboardCheck,
    voicePrompt: "Book a dental check-up for Thursday at 3:30.",
    statusPill: "Selected Thu 3:30 PM",
    stepLabel: "3 of 4",
  },
  {
    id: "calendar",
    title: "Add it to your calendar",
    desc: "Read an invite or say the time aloud. DeskPilot creates the event in Calendar with location and notes.",
    icon: Calendar,
    voicePrompt: "Add dinner with Maya on Friday at 8 pm.",
    statusPill: "Drafted Friday 8:00 PM",
    stepLabel: "2 of 2",
  },
  {
    id: "files",
    title: "Organise files",
    desc: "Clean up your Downloads folder in one sentence. DeskPilot sorts PDFs, photos, and invoices neatly.",
    icon: Folder,
    voicePrompt: "Put all receipts from December into Taxes 2026.",
    statusPill: "Moved 6 files to Taxes 2026",
    stepLabel: "6 of 6",
  },
  {
    id: "learn",
    title: "Learn where things are",
    desc: "Ask how to change a setting and watch DeskPilot guide you straight to the exact menu item.",
    icon: HelpCircle,
    voicePrompt: "Where do I turn on Night light on Windows 11?",
    statusPill: "Pointed to Display → Night light",
    stepLabel: "1 of 2",
  },
  {
    id: "message",
    title: "Message the people you love",
    desc: "Dictate a quick text. DeskPilot drafts it carefully and waits for your go-ahead to send.",
    icon: MessageCircle,
    voicePrompt: "Text Mom: landed safely, calling in 10 minutes.",
    statusPill: "Ready to send to Mom",
    stepLabel: "2 of 2",
  },
];

const GMAIL_ROWS = [
  {
    initials: "TR",
    bg: "#263238",
    name: "Theo Ramos",
    subject: "Saturday?",
    snippet: "Are we still on for...",
    time: "10:24 AM",
    unread: true,
  },
  {
    initials: "ML",
    bg: "#455a64",
    name: "Mei Lin",
    subject: "Book club",
    snippet: "Next month we are...",
    time: "9:51 AM",
    unread: true,
  },
  {
    initials: "GM",
    bg: "#5d4037",
    name: "Grace Mwangi",
    subject: "Your next session",
    snippet: "We have tw...",
    time: "9:12 AM",
    unread: false,
  },
  {
    initials: "AC",
    bg: "#2e7d32",
    name: "Ana Carter",
    subject: "Sunday lunch",
    snippet: "Bring the blue di...",
    time: "8:40 AM",
    unread: false,
  },
  {
    initials: "L",
    bg: "#0f766e",
    name: "City Library",
    subject: "Your hold is ready",
    snippet: "Pick it up withi...",
    time: "Mon",
    unread: false,
  },
  {
    initials: "KM",
    bg: "#3e2723",
    name: "Kofi Mensah",
    subject: "Quiz night",
    snippet: "We need a sixth player o...",
    time: "Sat",
    unread: false,
  },
];

export function UseCasesSection() {
  const [activeId, setActiveId] = useState("email");
  const current = USE_CASES.find((u) => u.id === activeId) ?? USE_CASES[0];

  return (
    <section
      id="use-cases"
      className="mx-auto max-w-[1160px] scroll-mt-28 px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-[560px] text-center"
      >
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#526071]">
          Use cases
        </p>
        <h2 className="mt-3 text-[34px] font-bold leading-[1.08] tracking-[-0.035em] text-[#07162b] sm:text-[46px]">
          What you can ask it to do
        </h2>
        <p className="mx-auto mt-4 max-w-[440px] text-[15px] leading-[1.6] text-[#5a6778]">
          Real tasks in the apps you already use. Every example uses made-up
          names and data.
        </p>
      </motion.div>

      {/* Two Column Layout */}
      <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        {/* Left Accordion Tabs */}
        <div className="border-t border-[#e5e4df]">
          {USE_CASES.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                className="relative border-b border-[#e5e4df]"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className="flex w-full items-start gap-3.5 py-4.5 text-left transition hover:opacity-100 cursor-pointer"
                >
                  <Icon
                    className={`mt-0.5 h-4.5 w-4.5 shrink-0 transition-colors ${
                      isActive ? "text-[#ff5a36]" : "text-[#64748b]"
                    }`}
                  />
                  <div>
                    <div
                      className={`text-[14.5px] font-semibold transition-colors ${
                        isActive ? "text-[#07162b]" : "text-[#526071]"
                      }`}
                    >
                      {item.title}
                    </div>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pt-2 text-[13px] leading-[1.55] text-[#64748b]"
                        >
                          {item.desc}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </button>

                {/* Active coral progress underline */}
                {isActive && (
                  <motion.div
                    layoutId="use-case-underline"
                    className="absolute bottom-[-1px] left-0 h-[2px] w-24 bg-[#ff5a36]"
                    transition={{ type: "spring", stiffness: 320, damping: 30 }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Right Interactive Mockup Stage */}
        <div
          className="relative overflow-hidden rounded-[28px] p-5 sm:p-8"
          style={{
            background:
              "linear-gradient(155deg, #9dbaf2 0%, #c6cef2 45%, #ecdcd9 78%, #f8c6af 100%)",
          }}
        >
          {/* Floating Voice Prompt Pill */}
          <motion.div
            key={`prompt-${current.id}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-20 mb-3 flex w-fit max-w-full items-center gap-2 rounded-full border border-white/80 bg-white px-3.5 py-2 shadow-[0_10px_24px_-10px_rgba(7,22,43,0.18)]"
          >
            <span className="flex items-center gap-[2px] shrink-0">
              <span className="h-2 w-[2px] rounded-full bg-[#ff5a36]" />
              <span className="h-3.5 w-[2px] rounded-full bg-[#ff5a36]" />
              <span className="h-2.5 w-[2px] rounded-full bg-[#ff5a36]" />
              <span className="h-3 w-[2px] rounded-full bg-[#ff5a36]" />
            </span>
            <span className="truncate text-[12px] font-medium text-[#1e293b]">
              {current.voicePrompt}
            </span>
          </motion.div>

          {/* Safari Frame */}
          <div className="relative overflow-hidden rounded-[18px] border border-white/75 bg-white shadow-[0_24px_54px_-18px_rgba(7,22,43,0.22)]">
            {/* Chrome Bar */}
            <div className="flex h-9 items-center justify-between border-b border-[#eceef2] bg-[#fafbfc] px-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <div className="ml-2 hidden items-center gap-1 text-[#94a3b8] sm:flex">
                  <ChevronLeft className="h-3 w-3" />
                  <ChevronRight className="h-3 w-3" />
                </div>
              </div>
              <div className="flex h-5.5 min-w-[140px] flex-1 max-w-[260px] items-center justify-center gap-1 rounded bg-[#eef0f4] px-2 text-[10.5px] text-[#64748b]">
                <Lock className="h-2.5 w-2.5" />
                <span className="truncate">
                  {activeId === "email"
                    ? "mail.google.com"
                    : activeId === "video"
                      ? "youtube.com"
                      : activeId === "book"
                        ? "clinic.example/book"
                        : activeId === "calendar"
                          ? "Calendar.app"
                          : activeId === "files"
                          ? "Explorer · Downloads"
                          : activeId === "learn"
                            ? "Windows Settings"
                            : "Messages"}
                </span>
              </div>
              <div className="hidden items-center gap-1.5 text-[#94a3b8] sm:flex">
                <Share className="h-3 w-3" />
                <Plus className="h-3 w-3" />
                <Copy className="h-2.5 w-2.5" />
              </div>
            </div>

            {/* Dynamic Mock App Content */}
            <div className="relative min-h-[290px] bg-white p-4">
              <AnimatePresence mode="wait">
                {activeId === "email" ? (
                  <motion.div
                    key="gmail"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Top search bar */}
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-[14px] font-semibold text-[#1e293b]">
                        <span className="flex h-6 w-6 items-center justify-center rounded bg-[#fef2f2] text-[12px] font-bold text-[#ea4335]">
                          M
                        </span>
                        <span>Gmail</span>
                      </div>
                      <div className="flex flex-1 max-w-[250px] items-center gap-2 rounded-full bg-[#edf2fc] px-3 py-1.5 text-[11px] text-[#64748b]">
                        <Search className="h-3 w-3" />
                        <span>Search mail</span>
                      </div>
                      <div className="hidden items-center gap-2 text-[#64748b] sm:flex">
                        <HelpCircle className="h-3.5 w-3.5" />
                        <Settings className="h-3.5 w-3.5" />
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#7e57c2] text-[10px] font-bold text-white">
                          S
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-[110px_1fr] gap-3 sm:grid-cols-[130px_1fr]">
                      {/* Left sidebar */}
                      <div className="space-y-1 text-[11px] text-[#475569]">
                        <div className="mb-2 inline-flex w-full items-center gap-2 rounded-xl bg-[#c2e7ff] px-3 py-2 font-semibold text-[#001d35]">
                          <span className="text-xs">✎</span> Compose
                        </div>
                        <div className="flex items-center justify-between rounded-full bg-[#d3e3fd]/60 px-2.5 py-1 font-semibold text-[#001d35]">
                          <span className="flex items-center gap-1.5">
                            <Mail className="h-3 w-3" /> Inbox
                          </span>
                          <span>2</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1">
                          <Star className="h-3 w-3" /> Starred
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1">
                          <Clock className="h-3 w-3" /> Snoozed
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1">
                          <Send className="h-3 w-3" /> Sent
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1">
                          <FileText className="h-3 w-3" /> Drafts
                        </div>
                      </div>

                      {/* Inbox list */}
                      <div>
                        <div className="grid grid-cols-3 border-b border-[#eceef2] pb-2 text-[10.5px] font-semibold">
                          <span className="border-b-2 border-[#0b57d0] pb-1.5 text-[#0b57d0]">
                            Primary
                          </span>
                          <span className="text-[#64748b]">Promotions</span>
                          <span className="text-[#64748b]">Social</span>
                        </div>
                        <div className="divide-y divide-[#f1f3f6]">
                          {GMAIL_ROWS.map((row) => (
                            <div
                              key={row.name}
                              className="flex items-center justify-between gap-2 py-2 text-[10.5px]"
                            >
                              <div className="flex min-w-0 items-center gap-2">
                                <span
                                  className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full text-[8.5px] font-bold text-white"
                                  style={{ backgroundColor: row.bg }}
                                >
                                  {row.initials}
                                </span>
                                <span
                                  className={`truncate ${
                                    row.unread
                                      ? "font-bold text-[#07162b]"
                                      : "text-[#475569]"
                                  }`}
                                >
                                  {row.name}
                                </span>
                              </div>
                              <div className="hidden min-w-0 flex-1 truncate px-2 sm:block">
                                <span
                                  className={
                                    row.unread
                                      ? "font-semibold text-[#07162b]"
                                      : "text-[#475569]"
                                  }
                                >
                                  {row.subject}
                                </span>
                                <span className="text-[#94a3b8]">
                                  {" "}
                                  - {row.snippet}
                                </span>
                              </div>
                              <span
                                className={`shrink-0 text-[9.5px] ${
                                  row.unread
                                    ? "font-bold text-[#07162b]"
                                    : "text-[#94a3b8]"
                                }`}
                              >
                                {row.time}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeId}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="flex min-h-[250px] flex-col justify-center rounded-xl border border-[#f1f2f5] bg-[#fafbfc] p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff2ee] text-[#ff5a36]">
                        {React.createElement(current.icon, {
                          className: "h-5 w-5",
                        })}
                      </span>
                      <div>
                        <h4 className="text-[15px] font-bold text-[#07162b]">
                          {current.title}
                        </h4>
                        <p className="text-[12px] text-[#64748b]">
                          {current.statusPill}
                        </p>
                      </div>
                    </div>
                    <div className="mt-5 space-y-2.5">
                      <div className="h-3 w-3/4 rounded-full bg-[#e6eaf0]" />
                      <div className="h-3 w-1/2 rounded-full bg-[#eef1f5]" />
                      <div className="mt-4 h-20 rounded-xl border border-[#e5e8ef] bg-white p-3.5 text-[12px] text-[#475569]">
                        &ldquo;{current.voicePrompt}&rdquo;
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dotted curved trajectory + animated Drop */}
              {activeId === "email" ? (
                <>
                  <svg
                    className="pointer-events-none absolute left-4 top-0 h-44 w-56 opacity-70"
                    viewBox="0 0 220 170"
                    fill="none"
                  >
                    <path
                      d="M14 8 C 68 42, 118 76, 168 122"
                      stroke="#FF6340"
                      strokeWidth="2.5"
                      className="trail-dots"
                    />
                  </svg>
                  <motion.div
                    key={`drop-${activeId}`}
                    initial={{ x: -35, y: -25, opacity: 0.7 }}
                    animate={{ x: 0, y: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 120, damping: 16 }}
                    className="pointer-events-none absolute left-[46%] top-[44%]"
                  >
                    <DropIcon size={38} variant="working" tilt={-20} />
                  </motion.div>
                </>
              ) : (
                <motion.div
                  key={`drop-${activeId}`}
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 160, damping: 18 }}
                  className="pointer-events-none absolute bottom-5 right-6"
                >
                  <DropIcon size={38} variant="working" tilt={-20} />
                </motion.div>
              )}
            </div>
          </div>

          {/* Bottom status pill */}
          <div className="relative z-20 mt-3 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white px-3 py-1.5 text-[11.5px] shadow-[0_8px_20px_-8px_rgba(7,22,43,0.18)]">
            <DropIcon size={14} variant="idle" tilt={-18} />
            <span className="font-semibold text-[#07162b]">
              {current.statusPill}
            </span>
            <span className="rounded-full bg-[#f1f2f5] px-1.5 py-0.5 font-mono text-[10px] text-[#64748b]">
              {current.stepLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
