"use client";

const messages = [
  {
    sender: "Kofi Asante",
    text: "I've uploaded the revised logo files — let me know your thoughts on the direction!",
    time: "10:32 am",
    unread: true,
    avatar: "KA",
    color: "bg-brand-purple-light text-brand-purple-dark",
  },
  {
    sender: "Zara Nwosu",
    text: "The final cut is ready for your approval. I've also included the raw files as requested.",
    time: "9:14 am",
    unread: true,
    avatar: "ZN",
    color: "bg-[#E1F5EE] text-[#085041]",
  },
  {
    sender: "Tunde Eze",
    text: "Quick question on the API integration — are we using REST or GraphQL for the dashboard?",
    time: "Yesterday",
    unread: false,
    avatar: "TE",
    color: "bg-[#FAEEDA] text-[#633806]",
  },
];

export function RecentMessages({ onOpenInbox }: { onOpenInbox: () => void }) {
  return (
    <div className="bg-background-primary border border-border-tertiary rounded-lg p-4">
      <div className="flex items-center justify-between mb-3.5">
        <h2 className="text-sm font-medium text-text-primary">
          Recent messages
        </h2>
        <button
          onClick={onOpenInbox}
          className="text-xs text-brand-purple cursor-pointer hover:underline"
        >
          Open inbox ↗
        </button>
      </div>

      {/* Scrollable tabs on mobile */}
      <div className="flex gap-0 border-b border-border-tertiary mb-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <button className="text-xs px-3 py-1.5 text-brand-purple border-b-2 border-brand-purple font-medium -mb-px">
          All
        </button>
        <button className="text-xs px-3 py-1.5 text-text-secondary hover:text-text-primary">
          Unread (7)
        </button>
        <button className="text-xs px-3 py-1.5 text-text-secondary hover:text-text-primary">
          Projects
        </button>
      </div>

      <div className="space-y-1">
        {messages.map((m, i) => (
          <div
            key={i}
            className="flex gap-2 p-2 rounded-md cursor-pointer hover:bg-background-secondary transition-colors"
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium shrink-0 ${m.color}`}
            >
              {m.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium text-text-primary">
                {m.sender}
              </div>
              <div className="text-[11px] text-text-secondary truncate">
                {m.text}
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0">
              <div className="text-[10px] text-text-tertiary">{m.time}</div>
              {m.unread && (
                <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
