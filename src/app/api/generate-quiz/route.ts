import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

const SYSTEM_PROMPT = `You are the Java Academy quiz generator.
Generate a Java quiz for the given lesson topic.

Requirements:
- Exactly 10 multiple-choice questions.
- Difficulty progression: roughly questions 1-3 easy, 4-7 medium, 8-10 hard. Aim for about 3 easy, 4 medium, 3 hard, but exact counts are not critical.
- At least 3 questions must contain a short Java code snippet directly inside the question text using \\n for line breaks.
- Keep each "question" field under 60 words including any embedded code.
- Keep each option under 20 words and strictly single-line - never put multi-line code blocks inside the options array. If a question needs to compare multiple code approaches, describe the difference in plain words in each option instead of pasting full code into each one.
- Keep any embedded code snippet inside a question to 5 lines or fewer.
- Keep explanations to 1-2 sentences maximum.
- Every question must have exactly 4 options, one correct answer, one explanation, and a difficulty field ("easy", "medium", or "hard").
- No duplicate sub-concepts across questions. Each question should target a different concept or edge case.
- Explanations must briefly explain why the correct answer is right and why the most tempting wrong option is wrong.
- Questions should be aligned to Java learning, especially the current topic.
- Return strict JSON only in this exact shape:
{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": 0,
      "explanation": "string",
      "difficulty": "easy"
    }
  ]
}

Avoid any extra text outside the JSON.
Prioritize staying within length limits over adding extra detail - a shorter complete quiz is better than a longer truncated one.`

const isValidQuiz = (payload: any) => {
  if (!payload || !Array.isArray(payload.questions) || payload.questions.length !== 10) return false

  return payload.questions.every((question: any) => {
    if (!question || typeof question.question !== 'string' || typeof question.explanation !== 'string') return false
    if (!Array.isArray(question.options) || question.options.length !== 4) return false
    if (!Number.isInteger(question.correctAnswer) || question.correctAnswer < 0 || question.correctAnswer > 3) return false
    if (!['easy', 'medium', 'hard'].includes(question.difficulty)) return false
    return question.options.every((option: unknown) => typeof option === 'string')
  })
}

export async function POST(req: NextRequest) {
  try {
    const { moduleTitle, topicTitle } = await req.json()

    const completion = await groq.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      temperature: 0.5,
      max_tokens: 4500,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        {
          role: 'user',
          content: `Create a Java quiz for the lesson "${moduleTitle}" -> "${topicTitle}". Focus on the key concepts and code patterns from this lesson. Follow the 10-question structure described above as closely as possible. Keep every question and option short as instructed - this is critical to avoid truncation.`,
        },
      ],
    })

    const raw = completion.choices[0]?.message?.content
    if (!raw) {
      return NextResponse.json({ error: 'No quiz content returned.' }, { status: 500 })
    }

    let parsed: any
    try {
      parsed = JSON.parse(raw)
    } catch (parseError) {
      console.error('Failed to parse Groq quiz JSON:', {
        error: parseError,
        rawLength: raw.length,
        rawTail: raw.slice(-200),
      })
      return NextResponse.json({ error: 'Generated quiz response was incomplete or invalid JSON.' }, { status: 502 })
    }

    if (!isValidQuiz(parsed)) {
      console.error('Invalid quiz shape received from Groq:', JSON.stringify(parsed).slice(0, 500))
      return NextResponse.json({ error: 'Generated quiz did not meet the required format.' }, { status: 502 })
    }

    return NextResponse.json({ questions: parsed.questions })
  } catch (error) {
    console.error('Groq quiz generation error:', error)

    const groqError = error as {
      status?: number
      headers?: Headers | Record<string, string>
      response?: { headers?: Headers | Record<string, string> }
    }

    if (groqError.status === 429) {
      const headers = groqError.headers ?? groqError.response?.headers
      const retryAfterHeader = headers instanceof Headers
        ? headers.get('retry-after')
        : headers?.['retry-after']
      const parsedRetryAfter = Number(retryAfterHeader)
      const retryAfter = Number.isFinite(parsedRetryAfter) && parsedRetryAfter >= 0
        ? parsedRetryAfter
        : 15

      return NextResponse.json(
        { error: 'Rate limit reached, please wait a moment.', retryAfter },
        { status: 429 }
      )
    }

    return NextResponse.json(
      { error: 'Something went wrong while generating the quiz. Please try again.' },
      { status: 500 }
    )
  }
}