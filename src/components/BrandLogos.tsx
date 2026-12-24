import React from "react";

export function LoootMark({ className = "h-3.5 w-auto" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 font-semibold tracking-tight ${className}`}>
      <svg
        width="16"
        height="10"
        viewBox="0 0 24 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M6.5 11.5C3.46243 11.5 1 9.03757 1 6C1 2.96243 3.46243 0.5 6.5 0.5C9.5 0.5 11 4.5 12 6C13 7.5 14.5 11.5 17.5 11.5C20.5376 11.5 23 9.03757 23 6C23 2.96243 20.5376 0.5 17.5 0.5C14.5 0.5 13 4.5 12 6C11 7.5 9.5 11.5 6.5 11.5Z"
          stroke="#48D189"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      <span>looot</span>
    </span>
  );
}

export function OpenAILogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5a4.5 4.5 0 0 1 4.2 6.1" />
      <path d="M20.2 7.2a4.5 4.5 0 0 1-3.2 7.6" />
      <path d="M20.2 16.8a4.5 4.5 0 0 1-7.4 1.5" />
      <path d="M12 21.5a4.5 4.5 0 0 1-4.2-6.1" />
      <path d="M3.8 16.8a4.5 4.5 0 0 1 3.2-7.6" />
      <path d="M3.8 7.2a4.5 4.5 0 0 1 7.4-1.5" />
    </svg>
  );
}

export function AnthropicLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M13.8 4h2.8l5.4 16h-2.9l-1.1-3.4h-5.6l-1.1 3.4H8.4L13.8 4zm1.4 4.1-2 6.1h4l-2-6.1zM5.6 4h2.6l-1.5 4.7L9.3 20H6.5L4.7 13.7 2.8 20H0L5.6 4z" opacity="0.95" />
    </svg>
  );
}

export function GeminiLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c.3 5.2 4.8 9.7 10 10-5.2.3-9.7 4.8-10 10-.3-5.2-4.8-9.7-10-10 5.2-.3 9.7-4.8 10-10z" />
    </svg>
  );
}

export function OpenRouterLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 6 7 12l12 6" />
      <circle cx="6.5" cy="12" r="2" fill="currentColor" />
      <circle cx="19" cy="6" r="1.5" fill="currentColor" />
      <circle cx="19" cy="18" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function OllamaLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 10V5.5C7 4 8.2 3 9 4l1.5 2.5h3L15 4c.8-1 2 0 2 1.5V10" />
      <path d="M6.5 21v-7a5.5 5.5 0 0 1 11 0v7" />
      <circle cx="10" cy="12.5" r="0.8" fill="currentColor" />
      <circle cx="14" cy="12.5" r="0.8" fill="currentColor" />
      <path d="M11 15h2" />
    </svg>
  );
}

export function LMStudioLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="4" fill="currentColor" />
      <path d="M7 8h10M7 12h10M7 16h6" stroke="#fcfcfb" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function VLLMLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 5h4.2l4.8 11.5L16.8 5H21L13.5 20h-3L3 5z" />
    </svg>
  );
}

export function SkydiveIcon({ size = 28 }: { size?: number }) {
  return (
    <span
      className="inline-flex items-center justify-center rounded-lg border border-sky-200 bg-gradient-to-br from-sky-50 via-blue-100 to-sky-200 shadow-inner"
      style={{ width: size, height: size }}
    >
      <svg width={size * 0.68} height={size * 0.68} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" fill="#60A5FA" fillOpacity="0.3" stroke="#2563EB" strokeWidth="1.5" />
        <path d="M12 7c2.4 0 4 2 4 4.5 0 2.5-4 6.5-4 6.5s-4-4-4-6.5C8 9 9.6 7 12 7z" fill="#0EA5E9" />
        <circle cx="12" cy="11" r="1.4" fill="#E0F2FE" />
      </svg>
    </span>
  );
}

export function GitHubMark({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}
