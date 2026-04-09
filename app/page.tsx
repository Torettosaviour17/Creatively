"use client";

import { Sidebar } from "./components/sidebar";
import { Topbar } from "./components/topbar";
import { AIPanel } from "./components/ai-panel";
import { StatsCards } from "./components/stats-cards";
import { TopMatches } from "./components/top-matches";
import { ActiveProjects } from "./components/active-projects";
import { RecentMessages } from "./components/recent-messages";

export default function DashboardPage() {
  const handlePrompt = (prompt: string) => {
    console.log("AI Prompt:", prompt);
    // Here you can connect to your own AI service or update state
  };

  const handleViewAll = (section: string) => {
    console.log(`Navigate to ${section}`);
    // Here you can implement routing or modal opening
  };

  return (
    <div className="flex h-[680px] bg-background-tertiary rounded-lg overflow-hidden border border-border-tertiary">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <div className="flex-1 overflow-y-auto p-5">
          <AIPanel onPrompt={handlePrompt} />
          <StatsCards />
          <div className="grid grid-cols-2 gap-3.5 mb-5">
            <TopMatches onViewAll={() => handleViewAll("top matches")} />
            <ActiveProjects
              onViewAll={() => handleViewAll("active projects")}
            />
          </div>
          <RecentMessages onOpenInbox={() => handleViewAll("inbox")} />
        </div>
      </main>
    </div>
  );
}
