"use client";

import { Star } from "lucide-react";

const creatives = [
  {
    initials: "KA",
    name: "Kofi Asante",
    role: "Brand Designer · Lagos",
    tag: "Designer",
    rating: 4.9,
    jobs: 38,
    color: "bg-brand-purple-light text-brand-purple-dark",
    tagColor: "bg-brand-purple-light text-brand-purple-dark",
  },
  {
    initials: "ZN",
    name: "Zara Nwosu",
    role: "Photographer · Abuja",
    tag: "Photo",
    rating: 4.8,
    jobs: 22,
    color: "bg-[#E1F5EE] text-[#085041]",
    tagColor: "bg-[#E1F5EE] text-[#085041]",
  },
  {
    initials: "TE",
    name: "Tunde Eze",
    role: "Fullstack Dev · Remote",
    tag: "Dev",
    rating: 5.0,
    jobs: 61,
    color: "bg-[#FAEEDA] text-[#633806]",
    tagColor: "bg-[#FAEEDA] text-[#633806]",
  },
  {
    initials: "LM",
    name: "Lena Müller",
    role: "Copywriter · Remote",
    tag: "Writer",
    rating: 4.7,
    jobs: 45,
    color: "bg-[#FAECE7] text-[#4A1B0C]",
    tagColor: "bg-[#FAECE7] text-[#4A1B0C]",
  },
];

export function TopMatches({ onViewAll }: { onViewAll: () => void }) {
  return (
    <div className="bg-background-primary border border-border-tertiary rounded-lg p-4">
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="text-sm font-medium text-text-primary">
          Top matches for you
        </h2>
        <button
          onClick={onViewAll}
          className="text-xs text-brand-purple cursor-pointer"
        >
          View all ↗
        </button>
      </div>
      <div className="flex flex-col gap-2.5">
        {creatives.map((c) => (
          <div
            key={c.name}
            className="flex items-center gap-2.5 p-2 rounded-md cursor-pointer hover:bg-background-secondary"
          >
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-medium shrink-0 ${c.color}`}
            >
              {c.initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-medium text-text-primary">
                {c.name}
              </div>
              <div className="text-[11px] text-text-secondary">{c.role}</div>
            </div>
            <div className="text-right">
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${c.tagColor}`}
              >
                {c.tag}
              </span>
              <div className="text-[11px] text-text-tertiary mt-0.5 flex items-center gap-0.5">
                <Star size={10} className="fill-yellow-400 text-yellow-400" />
                {c.rating} · {c.jobs} jobs
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
