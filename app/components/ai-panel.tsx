"use client";

import { User } from "lucide-react";

interface AIPanelProps {
  onPrompt: (prompt: string) => void;
}

export function AIPanel({ onPrompt }: AIPanelProps) {
  const chips = [
    {
      label: "Show top designers ↗",
      prompt:
        "Show me the top designers available this week for my product launch",
    },
    {
      label: "Message Kofi ↗",
      prompt:
        "Send a project update request to Kofi on the Brand Identity project",
    },
    {
      label: "Write a brief ↗",
      prompt: "Help me write a creative brief for a social media campaign",
    },
  ];

  return (
    <div className="bg-brand-purple-light border border-[#AFA9EC] rounded-lg p-3.5 mb-5">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-5 h-5 bg-brand-purple rounded-md flex items-center justify-center">
          <User size={12} className="text-white" />
        </div>
        <div className="text-[13px] font-medium text-brand-purple-dark">
          AI assistant — Good morning, Amina!
        </div>
      </div>
      <p className="text-xs text-brand-purple-dark leading-relaxed mb-2.5">
        Based on your upcoming product launch, I&apos;ve found 3 top-rated
        designers and 2 video editors available this week. Your &quot;Brand
        Identity&quot; project is 68% complete — want me to send a check-in to
        Kofi?
      </p>
      <div className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <button
            key={chip.label}
            onClick={() => onPrompt(chip.prompt)}
            className="text-[11px] px-2.5 py-1 rounded-full border border-[#AFA9EC] text-brand-purple-dark bg-background-primary hover:bg-brand-purple-light cursor-pointer whitespace-nowrap"
          >
            {chip.label}
          </button>
        ))}
      </div>
    </div>
  );
}
