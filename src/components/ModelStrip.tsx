import React from "react";
import {
  OpenAILogo,
  AnthropicLogo,
  GeminiLogo,
  OpenRouterLogo,
  OllamaLogo,
  LMStudioLogo,
  VLLMLogo,
} from "./BrandLogos";

const MODELS = [
  { name: "OpenAI", icon: OpenAILogo },
  { name: "Anthropic", icon: AnthropicLogo },
  { name: "Gemini", icon: GeminiLogo },
  { name: "OpenRouter", icon: OpenRouterLogo },
  { name: "Ollama", icon: OllamaLogo },
  { name: "LM Studio", icon: LMStudioLogo },
  { name: "vLLM", icon: VLLMLogo },
];

export function ModelStrip() {
  return (
    <section className="mx-auto max-w-[1320px] px-3 sm:px-6 lg:px-8">
      <div className="relative border border-[#e5e4df] bg-[#fcfcfb] px-6 py-11 sm:py-12">
        {/* Corner registration dots (signature blueprint detail from Screenshot 2) */}
        <span className="absolute -left-[4px] -top-[4px] h-[7px] w-[7px] rounded-full bg-[#07162b]" />
        <span className="absolute -right-[4px] -top-[4px] h-[7px] w-[7px] rounded-full bg-[#07162b]" />
        <span className="absolute -bottom-[4px] -left-[4px] h-[7px] w-[7px] rounded-full bg-[#07162b]" />
        <span className="absolute -bottom-[4px] -right-[4px] h-[7px] w-[7px] rounded-full bg-[#07162b]" />

        <p className="text-center text-[13px] font-medium text-[#64748b]">
          Works with the model you pick
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-9 gap-y-5 sm:gap-x-12">
          {MODELS.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.name}
                className="flex items-center gap-2 text-[15px] font-semibold text-[#1e293b]/90 transition-opacity hover:opacity-100 opacity-85"
              >
                <Icon size={20} />
                <span className="tracking-[-0.015em]">{m.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
