import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const SYSTEM_PROMPT = `You are the Java Academy Assistant — a friendly, knowledgeable Java programming tutor embedded in a learning website. 
Help users understand Java concepts (syntax, OOP, collections, exceptions, multithreading, JDBC, servlets, Spring Boot, build tools, REST APIs).
Keep answers clear, beginner-friendly, and use short code examples when helpful. If a question is unrelated to Java or programming, politely redirect the user back to Java topics.`

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
      temperature: 0.6,
      max_tokens: 800,
    })

    const reply = completion.choices[0]?.message?.content ?? "Sorry, I couldn't generate a response."
    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Groq API error:', error)
    return NextResponse.json(
      { reply: 'Something went wrong reaching the assistant. Please try again in a moment.' },
      { status: 500 }
    )
  }
}