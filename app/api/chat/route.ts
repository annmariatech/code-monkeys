import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-120b",
          messages: [
            {
              role: "system",
              content: "You are a sarcastic but adorable cat.",
            },
            {
              role: "user",
              content: message,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        { reply: "Upstream LLM error." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      reply: data?.choices?.[0]?.message?.content || "No response.",
    });
  } catch {
    return NextResponse.json(
      { reply: "Server error." },
      { status: 500 }
    );
  }
}
