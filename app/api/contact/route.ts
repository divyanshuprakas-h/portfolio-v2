export async function POST(request: Request) {
  let body: {
    topic?: unknown;
    name?: unknown;
    email?: unknown;
    message?: unknown;
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 60) : "General";
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return Response.json(
      { error: "Please fill out your name, email, and message." },
      { status: 400 }
    );
  }

  if (name.length > 120 || email.length > 160 || message.length > 4000) {
    return Response.json(
      { error: "Input exceeds allowed length." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    const forward = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, name, email, message }),
    }).catch(() => null);

    if (!forward || !forward.ok) {
      return Response.json(
        { error: "Delivery service failed — please email divyanshuprakash914@gmail.com directly." },
        { status: 502 }
      );
    }
  }

  return Response.json({
    ok: true,
    message: `Thanks ${name} — your note (${topic}) was received.`,
  });
}
