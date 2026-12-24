import React from "react";
import { BookOpen, Monitor, Star } from "lucide-react";
import { DropIcon } from "./DropIcon";
import {
  AnthropicLogo,
  GeminiLogo,
  GitHubMark,
  OllamaLogo,
  OpenAILogo,
  OpenRouterLogo,
} from "./BrandLogos";

const REPO_URL =
  "https://github.com/shivamkumarsingh98/Product-real-time-desktop-automation-tool";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "The companion", href: "#how-it-works" },
      { label: "Use cases", href: "#use-cases" },
      { label: "Who it's for", href: "#who-its-for" },
      { label: "Compare", href: "#compare" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Guides",
    links: [
      { label: "Master Plan", href: `${REPO_URL}/blob/main/docs/MASTER_PLAN.md` },
      { label: "Audit Report", href: `${REPO_URL}/blob/main/docs/AUDIT_REPORT.md` },
      { label: "Windows Deploy", href: `${REPO_URL}/blob/main/packaging/windows/README_DEPLOY.md` },
      { label: "Install", href: "#install" },
    ],
  },
  {
    title: "Project",
    links: [
      { label: "GitHub", href: REPO_URL },
      { label: "Releases", href: `${REPO_URL}/releases/latest` },
      { label: "Privacy & Reports", href: "#faq" },
      { label: "Security", href: "#how-it-works" },
    ],
  },
  {
    title: "Platforms",
    links: [
      { label: "Windows 10/11", href: "#install" },
      { label: "macOS (coming soon)", href: "#compare" },
      { label: "Linux (coming soon)", href: "#compare" },
      { label: "Issues", href: `${REPO_URL}/issues` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[#fcfcfb] px-3 py-4 sm:px-5 sm:py-5">
      <div className="mx-auto max-w-[1360px] rounded-[28px] bg-[#061428] px-6 py-14 text-white sm:px-12 sm:py-16">
        {/* Top Row */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h2 className="text-[34px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px]">
              Talk. It clicks.
              <br />
              Built for Windows 10/11.
            </h2>

            <a
              href="#"
              className="mt-8 inline-flex items-center gap-3 text-[24px] font-bold tracking-[-0.03em] text-white"
            >
              <DropIcon size={36} variant="idle" tilt={0} />
              <span>DeskPilot</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-[13px] font-semibold text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[12.5px] text-white/60">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="transition hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Middle Divider */}
        <div className="my-11 border-t border-white/10" />

        {/* Widget Row */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[12px] font-semibold text-white/90">
              Get DeskPilot
            </p>
            <div className="mt-3 flex items-center gap-2">
              <a
                href={REPO_URL}
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <GitHubMark size={16} />
              </a>
              <a
                href={`${REPO_URL}/blob/main/docs/MASTER_PLAN.md`}
                aria-label="Docs"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <BookOpen className="h-4 w-4" />
              </a>
              <a
                href={REPO_URL}
                aria-label="Star"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white/80 transition hover:bg-white/10 hover:text-white"
              >
                <Star className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-[12px] font-semibold text-white/90">Status</p>
            <div className="mt-3 inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-[12px] text-white/75">
              <span className="h-2 w-2 rounded-full bg-[#48D189]" />
              <span>Alpha Skeleton (~9K lines) · 72 tests passing</span>
            </div>
          </div>

          <div>
            <p className="text-[12px] font-semibold text-white/90 lg:text-right">
              Works with
            </p>
            <div className="mt-3 flex items-center gap-2">
              {[OpenAILogo, AnthropicLogo, GeminiLogo, OpenRouterLogo, OllamaLogo].map(
                (Logo, idx) => (
                  <span
                    key={idx}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white/85"
                  >
                    <Logo size={17} />
                  </span>
                )
              )}
            </div>
          </div>
        </div>

        {/* Platform Row */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 text-[12px] text-white/65">
          <div className="flex items-center gap-2 font-medium text-white/85">
            <Monitor className="h-3.5 w-3.5 text-white/70" />
            <span>Windows 10/11 · macOS &amp; Linux coming soon</span>
          </div>
          <div className="flex items-center gap-5">
            <a href="#install" className="transition hover:text-white">
              Install
            </a>
            <a href="#faq" className="transition hover:text-white">
              Privacy
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-white/45">
          <span>© DeskPilot</span>
          <span>·</span>
          <span>Real-time desktop automation tool</span>
          <span>·</span>
          <span>Not affiliated with OpenAI</span>
        </div>
      </div>
    </footer>
  );
}
