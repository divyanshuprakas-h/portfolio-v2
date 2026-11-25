"use client";

import { SearchIcon } from "@/components/Icons/MonochromeIcons";

interface NotesHeaderProps {
  query: string;
  onChangeQuery: (value: string) => void;
  guidesOnly: boolean;
  onToggleGuidesOnly: () => void;
}

export default function NotesHeader({
  query,
  onChangeQuery,
  guidesOnly,
  onToggleGuidesOnly,
}: NotesHeaderProps) {
  return (
    <header className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
      <h1 className="text-[36px] font-semibold tracking-[-0.03em] text-[#0D0D0D] sm:text-[44px]">
        Build Notes
      </h1>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex w-full items-center gap-2 rounded-[10px] border border-[#D8D8D8] bg-white px-3.5 py-2.5 sm:w-[290px]">
          <SearchIcon size={15} className="shrink-0 text-[#666666]" />
          <input
            type="search"
            value={query}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="Search notes, SLAM, RAG..."
            className="w-full bg-transparent text-[14px] text-[#0D0D0D] placeholder-[#777777] outline-none"
          />
        </div>

        <button
          type="button"
          onClick={onToggleGuidesOnly}
          aria-pressed={guidesOnly}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-[10px] border border-[#D8D8D8] bg-white px-3.5 py-2.5 text-[13.5px] text-[#0D0D0D] transition-colors hover:border-[#0D0D0D]"
        >
          <span
            className={`relative h-4 w-7 rounded-full transition-colors ${
              guidesOnly ? "bg-[#0D0D0D]" : "bg-[#D4D4D4]"
            }`}
          >
            <span
              className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-transform ${
                guidesOnly ? "right-0.5" : "left-0.5"
              }`}
            />
          </span>
          <span>Full guides only</span>
        </button>
      </div>
    </header>
  );
}
