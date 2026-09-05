'use client'

import { useEffect, useState } from 'react'
import Quiz from '@/components/tutorial/Quiz'
import Button from '@/components/ui/Button'
import { QuizQuestion } from '@/lib/types'

interface AIQuizProps {
  moduleTitle: string
  topicTitle: string
  moduleSlug: string
  topicSlug: string
}

const QUIZ_STORAGE_KEY = (moduleSlug: string, topicSlug: string) => `quiz-score:${moduleSlug}:${topicSlug}`

export default function AIQuiz({ moduleTitle, topicTitle, moduleSlug, topicSlug }: AIQuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingMessage, setLoadingMessage] = useState('Loading quiz questions...')
  const [error, setError] = useState('')
  const [bestScore, setBestScore] = useState<number | null>(null)
  const [quizVersion, setQuizVersion] = useState(0)
  const [completedScore, setCompletedScore] = useState<number | null>(null)

  useEffect(() => {
    if (!moduleSlug || !topicSlug) return

    const stored = window.localStorage.getItem(QUIZ_STORAGE_KEY(moduleSlug, topicSlug))
    if (!stored) {
      setBestScore(null)
      return
    }

    const parsed = Number(stored)
    if (!Number.isNaN(parsed)) {
      setBestScore(parsed)
    }
  }, [moduleSlug, topicSlug, quizVersion])

  useEffect(() => {
    const generateQuiz = async (isRetry = false): Promise<void> => {
      setLoading(true)
      setLoadingMessage('Loading quiz questions...')
      setError('')

      try {
        const res = await fetch('/api/generate-quiz', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ moduleTitle, topicTitle }),
        })

        if (!res.ok) {
          const data = await res.json().catch(() => ({}))
          const requestError = new Error(data.error || 'Failed to generate quiz.') as Error & {
            status?: number
            retryAfter?: number
          }
          requestError.status = res.status
          requestError.retryAfter = data.retryAfter
          throw requestError
        }

        const data = await res.json()
        if (!Array.isArray(data.questions) || data.questions.length === 0) {
          throw new Error('No quiz questions were returned.')
        }

        setQuestions(data.questions)
      } catch (err) {
        const requestError = err as Error & { status?: number; retryAfter?: number }

        if (!isRetry) {
          if (requestError.status === 429) {
            const retryAfterValue = requestError.retryAfter
            const retryAfter = typeof retryAfterValue === 'number' && Number.isFinite(retryAfterValue) && retryAfterValue >= 0
              ? retryAfterValue
              : 15
            setLoadingMessage('Please wait, generating your quiz...')
            await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000))
          }

          await generateQuiz(true)
          return
        }

        setError(err instanceof Error ? err.message : 'Something went wrong while generating the quiz.')
        setQuestions([])
      } finally {
        setLoading(false)
      }
    }

    generateQuiz()
  }, [moduleTitle, topicTitle, quizVersion])

  const handleQuizComplete = (percentage: number) => {
    setCompletedScore(percentage)

    if (!moduleSlug || !topicSlug) return

    const key = QUIZ_STORAGE_KEY(moduleSlug, topicSlug)
    const existing = Number(window.localStorage.getItem(key) ?? '0')

    if (Number.isNaN(existing) || percentage > existing) {
      window.localStorage.setItem(key, String(percentage))
      setBestScore(percentage)
    }
  }

  const handleRegenerate = () => {
    setQuizVersion((prev) => prev + 1)
    setCompletedScore(null)
  }

  return (
    <div className="my-8 rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600">Quiz Check</p>
          <h3 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">Quick Knowledge Test</h3>
        </div>

        {bestScore !== null && (
          <span className="rounded-full bg-gray-100 px-2.5 py-1 text-[11px] font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
            Best score: {bestScore}%
          </span>
        )}
      </div>

      {loading && (
        <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 p-6 text-center text-sm text-gray-600 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300">
          {loadingMessage}
        </div>
      )}

      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300">
          {error}
        </div>
      )}

      {!loading && !error && questions.length > 0 && (
        <div>
          {completedScore !== null && (
            <div className="mb-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300">
              Last score: {completedScore}%
            </div>
          )}

          <Quiz
            key={`quiz-${quizVersion}`}
            questions={questions}
            onComplete={handleQuizComplete}
          />
        </div>
      )}

      {!loading && !error && questions.length > 0 && (
        <div className="mt-4 flex justify-end">
          <Button variant="outline" size="sm" onClick={handleRegenerate}>
            New questions
          </Button>
        </div>
      )}
    </div>
  )
}
