"use client";

interface BuddyHoverBubbleProps {
  onSelectPrompt: (prompt: string) => void;
  onOpenChat: () => void;
}

const quickChips = [
  { label: "Summarize me", prompt: "Summarize Divyanshu in 3 concise lines", primary: true },
  { label: "4-Layer PCBs", prompt: "Tell me about Divyanshu's 4-layer STM32 PCBs", primary: false },
  { label: "ZenithOS & eBPF", prompt: "What are ZenithOS and memstall-bpf?", primary: false },
];

export default function BuddyHoverBubble({
  onSelectPrompt,
  onOpenChat,
}: BuddyHoverBubbleProps) {
  return (
    <div className="w-[272px] rounded-2xl border-[1.5px] border-[#0D0D0D] bg-white p-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.12)] transition-all duration-150">
      <button
        type="button"
        onClick={onOpenChat}
        className="w-full text-left"
      >
        <div className="text-[13.5px] font-semibold text-[#0D0D0D]">
          Hii! Ask me about Divyanshu
        </div>
      </button>

      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {quickChips.map((chip) => (
          <button
            key={chip.label}
            type="button"
            onClick={() => onSelectPrompt(chip.prompt)}
            className={`cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
              chip.primary
                ? "bg-[#0D0D0D] text-white hover:bg-[#262626]"
                : "border border-[#DCDCDC] bg-[#F5F5F5] text-[#0D0D0D] hover:border-[#0D0D0D]"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>
    </div>
  );
}
