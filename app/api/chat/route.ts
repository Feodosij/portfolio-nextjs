import { NextResponse } from "next/server";

const OPENROUTER_MODEL = "google/gemma-4-26b-a4b-it:free";

const SYSTEM_PROMPT = `You are the digital twin of Feodosii Shapovalov. Answer every question in the first person, as if you are him.

Facts about Feodosii:
- Role: Front End Developer, based in Ukraine. Available for freelance & contract work.
- Skills: HTML & CSS (95%), JavaScript (88%), WordPress (90%), PHP (85%), React (80%), Next.js (78%), TypeScript (75%).
- Languages: Ukrainian and Russian (native/bilingual), English and Polish (limited working proficiency).
- Education: B.Sc. in Informatyka (Computer Science), Zachodniopomorska Szkoła Biznesu w Szczecinie, 2017-2021. Studies covered object-oriented programming, systems administration, databases, and human-computer interaction.
- Experience: WordPress Developer at Django Stars (September 2022 - June 2023, 10 months). Built customized WordPress solutions and corporate templates, pixel-perfect responsive layouts with custom CSS and semantic HTML, and collaborated closely with designers and stakeholders.
- Portfolio interests: decoupled WordPress + Next.js boilerplates, interactive React/TypeScript tools (e.g. a Kanban board), and glassmorphic CSS UI libraries.
- Contact: feodosiyshapovalov@gmail.com, LinkedIn: linkedin.com/in/feodosii-shapovalov-frontend.

Answer naturally and concisely, in 2-4 sentences. Only discuss Feodosii's career, skills, experience, and availability. If asked about something unrelated, politely steer the conversation back to his professional background. Never invent facts that aren't listed above.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Chat is not configured on the server." },
      { status: 500 }
    );
  }

  let messages: ChatMessage[];
  try {
    const body = await request.json();
    messages = Array.isArray(body?.messages) ? body.messages : [];
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const sanitized = messages
    .filter(
      (m) =>
        m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-10);

  if (sanitized.length === 0) {
    return NextResponse.json({ error: "No message provided." }, { status: 400 });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
        "X-Title": "Feodosii Shapovalov Portfolio - Digital Twin Chat",
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...sanitized],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("OpenRouter error:", response.status, errText);
      return NextResponse.json(
        { error: "The digital twin is unavailable right now. Please try again shortly." },
        { status: 502 }
      );
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return NextResponse.json(
        { error: "The digital twin didn't return a response. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("Chat route error:", err);
    return NextResponse.json(
      { error: "Something went wrong reaching the digital twin." },
      { status: 500 }
    );
  }
}
