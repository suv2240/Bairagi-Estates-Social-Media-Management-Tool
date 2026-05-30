import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { propertyType, location, price, contentType } = await req.json();
    const prompt = `You are a real estate social media expert for Bairagi Estates, Kolkata.
Generate ${contentType} for a ${propertyType} in ${location} priced at Rs ${price} Lakhs.
Write in Hinglish (Hindi + English mix) for Bengali buyers. Be emotional and include strong CTA.
Return JSON only: { "caption": "...", "hashtags": ["..."], "bestTime": "..." }`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });
    const data = JSON.parse(completion.choices[0].message.content || "{}");
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ error: "Add OPENAI_API_KEY to .env.local" }, { status: 500 });
  }
}
