"use client";

const projects = [
  {
    name: "Brand Identity Redesign",
    client: "Kofi Asante · Due Jun 2",
    status: "In progress",
    progress: 68,
    tagColor: "bg-brand-purple-light text-brand-purple-dark",
    progressColor: "bg-brand-purple",
  },
  {
    name: "Product Launch Video",
    client: "Zara Nwosu · Due May 28",
    status: "Review",
    progress: 90,
    tagColor: "bg-[#FAEEDA] text-[#633806]",
    progressColor: "bg-[#BA7517]",
  },
  {
    name: "Website Revamp",
    client: "Tunde Eze · Due Jul 15",
    status: "Kickoff",
    progress: 15,
    tagColor: "bg-[#E6F1FB] text-[#0C447C]",
    progressColor: "bg-[#378ADD]",
  },
  {
    name: "Social Media Content Pack",
    client: "Lena Müller · Completed",
    status: "Delivered",
    progress: 100,
    tagColor: "bg-[#E1F5EE] text-[#085041]",
    progressColor: "bg-[#1D9E75]",
  },
];

export function ActiveProjects({ onViewAll }: { onViewAll: () => void }) {
  return (
    <div className="bg-background-primary border border-border-tertiary rounded-lg p-4">
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="text-sm font-medium text-text-primary">
          Active projects
        </h2>
        <button
          onClick={onViewAll}
          className="text-xs text-brand-purple cursor-pointer"
        >
          View all ↗
        </button>
      </div>
      <div className="flex flex-col gap-2">
        {projects.map((p) => (
          <div
            key={p.name}
            className="p-2.5 border border-border-tertiary rounded-md cursor-pointer hover:bg-background-secondary"
          >
            <div className="flex items-center justify-between mb-1">
              <div className="text-[13px] font-medium text-text-primary">
                {p.name}
              </div>
              <span
                className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${p.tagColor}`}
              >
                {p.status}
              </span>
            </div>
            <div className="text-[11px] text-text-secondary">{p.client}</div>
            <div className="h-0.5 bg-background-secondary rounded-full mt-2">
              <div
                className={`h-full rounded-full ${p.progressColor}`}
                style={{ width: `${p.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
