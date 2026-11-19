"use client";

import { useState } from "react";

const TOPICS = ["AI / Backend", "Robotics & CV", "Internship", "Just saying hi"] as const;

export default function ContactForm() {
  const [topic, setTopic] = useState<(typeof TOPICS)[number]>("AI / Backend");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, name, email, message }),
      });
      const data = (await res.json()) as { message?: string; error?: string };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please fill out all fields.");
        return;
      }

      setStatus("sent");
      setFeedback(data.message || "Note received — I'll get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error — feel free to email directly above.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-5 rounded-2xl border border-[#E4E4E4] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[20px] font-semibold text-[#0D0D0D]">Send a note</h2>

        <div className="flex flex-wrap gap-2">
          {TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`cursor-pointer rounded-full border px-3.5 py-1 text-[13px] transition-colors ${
                  active
                    ? "border-[#0D0D0D] bg-[#0D0D0D] font-medium text-white"
                    : "border-[#DCDCDC] bg-white text-[#444444] hover:border-[#0D0D0D]"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-[#333333]">Name</span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="rounded-[10px] border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-3 text-[14.5px] text-[#0D0D0D] placeholder-[#777777] outline-none focus:border-[#0D0D0D] focus:bg-white"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-[#333333]">Email</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            className="rounded-[10px] border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-3 text-[14.5px] text-[#0D0D0D] placeholder-[#777777] outline-none focus:border-[#0D0D0D] focus:bg-white"
          />
        </label>
      </div>

      <label className="flex flex-col gap-1.5">
        <span className="text-[13px] font-medium text-[#333333]">Message</span>
        <textarea
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me what you're working on..."
          className="resize-y rounded-[10px] border border-[#E5E5E5] bg-[#F5F5F5] px-4 py-3.5 text-[14.5px] text-[#0D0D0D] placeholder-[#777777] outline-none focus:border-[#0D0D0D] focus:bg-white"
        />
      </label>

      {feedback && (
        <p className="text-[13.5px] font-medium text-[#0D0D0D]">{feedback}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full cursor-pointer rounded-[10px] bg-[#0D0D0D] py-3.5 text-[15px] font-medium text-white transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {status === "sending" ? "Sending..." : "Send message →"}
      </button>
    </form>
  );
}
