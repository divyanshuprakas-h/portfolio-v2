"use client";

import { useRef, useState } from "react";
import BuddyMascot, { type BuddyMood } from "./BuddyMascot";
import BuddyHoverBubble from "./BuddyHoverBubble";
import BuddyChatDrawer, { type ChatMessage } from "./BuddyChatDrawer";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "bot",
    text: "Hii! I'm Divyanshu's portfolio guide. Ask me to summarize his background, projects, or stack — I only answer questions about his work.",
  },
];

export default function BuddyDock() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const leaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    leaveTimerRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 180);
  };

  const sendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsOpen(true);
    setIsHovered(false);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = (await res.json()) as { reply?: string };
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: "bot",
          text:
            data.reply ||
            "I'm scoped strictly to Divyanshu's portfolio — ask about his projects, skills, education, or how to reach him.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: "bot",
          text: "Could not reach the assistant right now. Try clicking a summary chip or reaching out on the Contact page.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const mood: BuddyMood = isLoading
    ? "thinking"
    : isHovered || isOpen
      ? "hover"
      : "idle";

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="fixed right-4 bottom-3 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-4"
    >
      {isOpen && (
        <BuddyChatDrawer
          messages={messages}
          isLoading={isLoading}
          onSend={sendMessage}
          onClose={() => setIsOpen(false)}
        />
      )}

      {!isOpen && isHovered && (
        <BuddyHoverBubble
          onSelectPrompt={sendMessage}
          onOpenChat={() => setIsOpen(true)}
        />
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open Divyanshu portfolio assistant"
        className="cursor-pointer bg-transparent p-0 focus:outline-none"
      >
        <BuddyMascot mood={mood} size={86} />
      </button>
    </div>
  );
}
