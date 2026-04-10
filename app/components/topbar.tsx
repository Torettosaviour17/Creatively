"use client";

import { Search } from "lucide-react";

export function Topbar() {
  return (
    <header className="px-5 py-3.5 bg-background-primary border-b border-border-tertiary flex items-center gap-3">
      <h1 className="text-[15px] font-medium text-text-primary flex-1">
        Dashboard
      </h1>
      <div className="hidden sm:flex items-center gap-2 bg-background-secondary border border-border-tertiary rounded-md px-3 py-1.5 text-[13px] text-text-tertiary cursor-text">
        <Search size={12} />
        <span>Search creatives, skills, projects...</span>
      </div>
      <button className="sm:hidden p-2 text-text-tertiary">
        <Search size={18} />
      </button>
      <button className="px-3.5 py-1.5 rounded-md text-[13px] font-medium bg-brand-purple text-white border border-brand-purple whitespace-nowrap">
        + <span className="hidden sm:inline">Post a brief</span>
      </button>
    </header>
  );
}
