"use client";

import {
  LayoutGrid,
  Users,
  Briefcase,
  MessageSquare,
  BarChart3,
  FileText,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { icon: LayoutGrid, label: "Dashboard", href: "/", badge: null },
  { icon: Users, label: "Discover", href: "/discover", badge: null },
  { icon: Briefcase, label: "Projects", href: "/projects", badge: "4" },
  { icon: MessageSquare, label: "Messages", href: "/messages", badge: "7" },
];

const toolItems = [
  { icon: BarChart3, label: "Analytics", href: "/analytics" },
  { icon: FileText, label: "Contracts", href: "/contracts" },
  { icon: Sparkles, label: "AI Match", href: "/ai-match" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <aside className="hidden md:flex w-[220px] md:w-20 lg:w-[220px] bg-background-primary border-r border-border-tertiary flex-col shrink-0 transition-all duration-200">
        <div className="p-5 pb-4 border-b border-border-tertiary hidden lg:block">
          <div className="text-lg font-medium text-text-primary">
            Creatively
          </div>
          <div className="text-[11px] text-text-tertiary mt-0.5">
            Where talent meets opportunity
          </div>
        </div>
        {/* Tablet logo */}
        <div className="p-5 pb-4 border-b border-border-tertiary flex lg:hidden justify-center">
          <div className="text-lg font-medium text-text-primary">C</div>
        </div>

        <nav className="px-2 py-3 flex-1">
          <div className="text-[10px] text-text-tertiary px-2 py-2 uppercase tracking-wider hidden lg:block">
            Main
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-2 py-2 rounded-md text-[13px] transition-colors ${
                  isActive
                    ? "bg-brand-purple-light text-brand-purple-dark font-medium"
                    : "text-text-secondary hover:bg-background-secondary hover:text-text-primary"
                }`}
                title={item.label}
              >
                <Icon size={16} className="opacity-70 shrink-0" />
                <span className="hidden lg:inline">{item.label}</span>
                {item.badge && (
                  <span className="ml-auto bg-brand-purple text-white text-[10px] px-1.5 py-px rounded-full hidden lg:block">
                    {item.badge}
                  </span>
                )}
                {item.badge && (
                  <span className="md:hidden lg:hidden absolute ml-6 -mt-4 bg-brand-purple text-white text-[8px] px-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="text-[10px] text-text-tertiary px-2 py-2 mt-4 uppercase tracking-wider hidden lg:block">
            Tools
          </div>
          {toolItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 px-2 py-2 rounded-md text-[13px] text-text-secondary hover:bg-background-secondary hover:text-text-primary transition-colors"
                title={item.label}
              >
                <Icon size={16} className="opacity-70 shrink-0" />
                <span className="hidden lg:inline">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border-tertiary flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-purple-light flex items-center justify-center text-xs font-medium text-brand-purple shrink-0">
            AL
          </div>
          <div className="flex-1 min-w-0 hidden lg:block">
            <div className="text-xs font-medium text-text-primary truncate">
              Amina Lawal
            </div>
            <div className="text-[10px] text-text-tertiary">Client account</div>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background-primary border-t border-border-tertiary flex justify-around items-center py-2 px-4 z-10">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center p-1 rounded-md ${
                isActive ? "text-brand-purple" : "text-text-tertiary"
              }`}
            >
              <Icon size={20} />
              <span className="text-[10px] mt-0.5">
                {item.label.split(" ")[0]}
              </span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}
