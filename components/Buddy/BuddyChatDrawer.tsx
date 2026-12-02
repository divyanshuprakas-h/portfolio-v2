"use client";

import { useEffect, useRef, useState } from "react";
import { starterPrompts } from "@/data/assistant";
import { CloseIcon } from "@/components/Icons/MonochromeIcons";
import BuddyMascot from "./BuddyMascot";

export interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
}

interface BuddyChatDrawerProps {
  messages: ChatMessage[];
  isLoading: boolean;
  onSend: (text: string) => void;
  onClose: () => void;
}

export default function BuddyChatDrawer({
  messages,
  isLoading,
  onSend,
  onClose,
}: BuddyChatDrawerProps) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSend(trimmed);
    setInput("");
  };

  return (
    <div
      role="dialog"
      aria-label="Divyanshu portfolio assistant"
      className="flex w-[360px] max-w-[calc(100vw-28px)] flex-col overflow-hidden rounded-2xl border-[1.5px] border-[#0D0D0D] bg-white shadow-[0_20px_50px_rgba(0,0,0,0.14)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#EAEAEA] bg-[#FAFAFA] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <BuddyMascot mood={isLoading ? "thinking" : "hover"} size={34} />
          <div>
            <div className="text-[14px] font-semibold text-[#0D0D0D]">
              Divyanshu&apos;s Assistant
            </div>
            <div className="text-[11.5px] text-[#666666]">
              Answers only about Divyanshu&apos;s work
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close assistant"
          className="cursor-pointer rounded-lg p-1.5 text-[#555555] transition-colors hover:bg-[#EFEFEF] hover:text-[#0D0D0D]"
        >
          <CloseIcon size={15} />
        </button>
      </div>

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex max-h-[340px] min-h-[230px] flex-col gap-2.5 overflow-y-auto bg-white px-4 py-3.5"
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={
              msg.role === "user"
                ? "max-w-[84%] self-end rounded-2xl rounded-br-sm bg-[#0D0D0D] px-3.5 py-2 text-[13px] leading-relaxed text-white"
                : "max-w-[88%] self-start rounded-2xl rounded-bl-sm border border-[#E6E6E6] bg-[#F4F4F4] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#1A1A1A]"
            }
          >
            {msg.text}
          </div>
        ))}

        {isLoading && (
          <div className="self-start rounded-2xl rounded-bl-sm border border-[#E6E6E6] bg-[#F4F4F4] px-3.5 py-2 text-[12.5px] text-[#555555]">
            Thinking...
          </div>
        )}

        <div className="mt-1 flex flex-wrap gap-1.5">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isLoading}
              onClick={() => onSend(prompt)}
              className="cursor-pointer rounded-full border border-[#D4D4D4] bg-white px-2.5 py-1 text-[11.5px] text-[#111111] transition-colors hover:border-[#0D0D0D] hover:bg-[#F5F5F5] disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#EAEAEA] bg-[#FAFAFA] px-3.5 py-2.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something about Divyanshu..."
          className="flex-1 bg-transparent text-[13px] text-[#0D0D0D] placeholder-[#777777] outline-none"
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          aria-label="Send question"
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#0D0D0D] text-[13px] font-semibold text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-35"
        >
          ↑
        </button>
      </form>
    </div>
  );
}
