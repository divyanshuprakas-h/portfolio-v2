import {
  buildPortfolioSystemPrompt,
  generateGroundedFallbackReply,
  isPortfolioScopedQuery,
} from "@/data/assistant";

const REFUSAL_MESSAGE =
  "I'm scoped strictly to Divyanshu's portfolio — I can only summarize his background, projects, tech stack, education, or how to reach him.";

async function askOpenAI(message: string, apiKey: string): Promise<string | null> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      temperature: 0.3,
      max_tokens: 220,
      messages: [
        { role: "system", content: buildPortfolioSystemPrompt() },
        { role: "user", content: message },
      ],
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  return data.choices?.[0]?.message?.content?.trim() || null;
}

async function askGemini(message: string, apiKey: string): Promise<string | null> {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: buildPortfolioSystemPrompt() }],
      },
      contents: [{ role: "user", parts: [{ text: message }] }],
      generationConfig: {
        temperature: 0.3,
        maxOutputTokens: 220,
      },
    }),
  });

  if (!res.ok) return null;
  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  return data.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
}

export async function POST(request: Request) {
  let body: { message?: unknown };
  try {
    body = (await request.json()) as { message?: unknown };
  } catch {
    return Response.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    return Response.json(
      { reply: "Ask me anything about Divyanshu's projects, skills, or background." },
      { status: 400 }
    );
  }

  // Hard scope gate before hitting any model
  if (!isPortfolioScopedQuery(message)) {
    return Response.json({ reply: REFUSAL_MESSAGE });
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    const reply = await askGemini(message, geminiKey).catch(() => null);
    if (reply) return Response.json({ reply });
  }

  const openaiKey = process.env.OPENAI_API_KEY;
  if (openaiKey) {
    const reply = await askOpenAI(message, openaiKey).catch(() => null);
    if (reply) return Response.json({ reply });
  }

  return Response.json({ reply: generateGroundedFallbackReply(message) });
}
