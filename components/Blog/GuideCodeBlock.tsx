"use client";

import { useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/Icons/MonochromeIcons";

interface GuideCodeBlockProps {
  filename: string;
  language: string;
  code: string;
}

export default function GuideCodeBlock({
  filename,
  language,
  code,
}: GuideCodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard write unavailable
    }
  };

  return (
    <div className="rounded-xl border border-[#E4E4E4] bg-[#F7F7F7] p-4 font-mono text-[12.5px] leading-[1.6] text-[#111111]">
      <div className="mb-2.5 flex items-center justify-between text-[11.5px] text-[#666666]">
        <span>
          {filename} · {language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-[#DCDCDC] bg-white px-2 py-0.5 text-[11px] text-[#111111] hover:border-[#0D0D0D]"
        >
          {copied ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="overflow-x-auto whitespace-pre">{code}</pre>
    </div>
  );
}
