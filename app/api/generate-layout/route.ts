import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are a layout generator AI.

Return ONLY valid JSON in this schema:

{
  "pageTitle": string,
  "heroTitle": string,
  "heroSubtitle": string,
  "sections": [
    { "id": string, "title": string, "body": string }
  ]
}
`,
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 300,
      temperature: 0.4,
    }),
  });

  const data = await response.json();
  let text = data.choices?.[0]?.message?.content || "{}";

  // remove ```json wrapper if present
  text = text.replace(/```json|```/g, "");

  try {
    return NextResponse.json(JSON.parse(text));
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid JSON returned", raw: text },
      { status: 500 }
    );
  }
}
