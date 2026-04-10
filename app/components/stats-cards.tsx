const stats = [
  { label: "Active projects", value: "4", change: "2 due this week" },
  { label: "Creatives hired", value: "12", change: "+3 this month" },
  { label: "Total spent", value: "$8.4k", change: "Budget: $15k" },
  { label: "Avg. rating given", value: "4.8", change: "Across 9 reviews" },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-background-secondary rounded-md p-3.5"
        >
          <div className="text-[11px] text-text-tertiary mb-1.5">
            {stat.label}
          </div>
          <div className="text-[22px] font-medium text-text-primary">
            {stat.value}
          </div>
          <div className="text-[11px] text-[#1D9E75] mt-0.5">{stat.change}</div>
        </div>
      ))}
    </div>
  );
}
