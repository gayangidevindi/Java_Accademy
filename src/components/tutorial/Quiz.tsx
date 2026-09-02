'use client'

import { useMemo, useState } from 'react'
import { Check, CheckCircle2, Trophy, X, XCircle } from 'lucide-react'
import { QuizQuestion } from '@/lib/types'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

const difficultyStyles = {
  easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  hard: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
} as const

export default function Quiz({
  questions,
  onComplete,
}: {
  questions: QuizQuestion[]
  onComplete?: (percentage: number) => void
}) {
  const [current, setCurrent] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<Array<number | null>>([])
  const [showResults, setShowResults] = useState(false)
  const [showReview, setShowReview] = useState(false)

  const question = questions[current]
  const selected = selectedAnswers[current] ?? null
  const isLastQuestion = current === questions.length - 1

  const computedScore = useMemo(() => {
    return questions.reduce((total, questionItem, index) => {
      const answer = index === current && selected !== null ? selected : selectedAnswers[index]
      return total + (answer === questionItem.correctAnswer ? 1 : 0)
    }, 0)
  }, [current, questions, selected, selectedAnswers])

  const percentage = Math.round((computedScore / questions.length) * 100)
  const passed = percentage >= 70

  const recordAnswer = (index: number) => {
    setSelectedAnswers((prev) => {
      const next = [...prev]
      next[current] = index
      return next
    })
  }

  const handleNext = () => {
    if (selected === null) return

    if (isLastQuestion) {
      const scoreForFinal = questions.reduce((total, questionItem, index) => {
        const answer = index === current ? selected : selectedAnswers[index]
        return total + (answer === questionItem.correctAnswer ? 1 : 0)
      }, 0)

      const finalPercentage = Math.round((scoreForFinal / questions.length) * 100)
      onComplete?.(finalPercentage)
      setShowResults(true)
      return
    }

    setCurrent((prev) => prev + 1)
  }

  const handleRestart = () => {
    setCurrent(0)
    setSelectedAnswers([])
    setShowResults(false)
    setShowReview(false)
    onComplete?.(0)
  }

  const handleReview = () => {
    setShowResults(false)
    setShowReview(true)
  }

  const resetToResults = () => {
    setShowResults(true)
    setShowReview(false)
  }

  if (!question) return null

  if (showResults) {
    const perfectScore = percentage === 100

    return (
      <div className="my-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
        <div className="mb-4 flex items-center justify-center">
          {perfectScore && (
            <div className="flex items-center justify-center gap-2 text-3xl">
              <span className="animate-bounce">🎉</span>
              <span className="animate-pulse">✨</span>
              <span className="animate-bounce">🎉</span>
            </div>
          )}
        </div>

        {perfectScore && (
          <div className="mb-4 flex justify-center">
            <div className="rounded-full border border-yellow-300 bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700 dark:border-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300">
              Perfect score!
            </div>
          </div>
        )}

        <div className="text-center">
          <div className="mb-2 flex items-center justify-center gap-2 text-red-600 dark:text-red-400">
            <Trophy className="h-7 w-7" />
            <span className="text-2xl font-bold">Quiz Results</span>
          </div>

          <p className="text-4xl font-extrabold text-gray-900 dark:text-white">
            {computedScore} <span className="text-xl text-gray-500">/ {questions.length}</span>
          </p>
          <p className="mt-2 text-lg font-semibold text-gray-700 dark:text-gray-200">{percentage}%</p>
          <p className={cn('mt-2 text-sm font-medium', passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400')}>
            {passed ? 'You passed! Great job.' : 'Not quite yet — review the explanations and try again.'}
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button variant="secondary" onClick={handleReview}>
            Review Answers
          </Button>
          <Button onClick={handleRestart}>Retry Quiz</Button>
        </div>
      </div>
    )
  }

  if (showReview) {
    return (
      <div className="my-6 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-950">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">Review Answers</h3>
          <Button size="sm" variant="secondary" onClick={resetToResults}>
            Back to Results
          </Button>
        </div>

        <div className="space-y-5">
          {questions.map((item, index) => {
            const userAnswer = selectedAnswers[index]
            const isCorrect = userAnswer === item.correctAnswer
            const difficulty = item.difficulty ?? 'medium'

            return (
              <div key={`${item.question}-${index}`} className="rounded-xl border border-gray-200 p-4 dark:border-gray-800">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Question {index + 1}</p>
                    <p className="mt-1 text-base font-semibold text-gray-900 dark:text-white">{item.question}</p>
                  </div>
                  <span className={cn('inline-flex rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-wide', difficultyStyles[difficulty])}>
                    {difficulty}
                  </span>
                </div>

                <div className="space-y-2">
                  {item.options.map((option, optionIndex) => {
                    const isOptionCorrect = optionIndex === item.correctAnswer
                    const isUserChoice = optionIndex === userAnswer

                    return (
                      <div
                        key={`${option}-${optionIndex}`}
                        className={cn(
                          'flex items-center justify-between gap-3 rounded-lg border px-3 py-2 text-sm',
                          isOptionCorrect && 'border-green-500 bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300',
                          isUserChoice && !isOptionCorrect && 'border-red-500 bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300'
                        )}
                      >
                        <span>{option}</span>
                        {isOptionCorrect && <CheckCircle2 className="h-4 w-4 text-green-600" />}
                        {isUserChoice && !isOptionCorrect && <XCircle className="h-4 w-4 text-red-600" />}
                      </div>
                    )
                  })}
                </div>

                <div className="mt-3 flex items-center gap-2 text-sm font-medium">
                  {isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                      <Check className="h-4 w-4" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400">
                      <X className="h-4 w-4" /> Incorrect
                    </span>
                  )}
                  <span className="text-gray-500 dark:text-gray-400">Your answer: {userAnswer !== null ? item.options[userAnswer] : 'No answer'}</span>
                </div>

                {item.explanation && (
                  <p className="mt-3 rounded-lg bg-gray-50 p-3 text-sm text-gray-700 dark:bg-gray-800 dark:text-gray-300">
                    {item.explanation}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <Button onClick={handleRestart}>Retry</Button>
        </div>
      </div>
    )
  }

  const difficulty = question.difficulty ?? 'medium'
  const progress = ((current + 1) / questions.length) * 100

  return (
    <div className="my-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-950">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-gray-400">
          Question {current + 1} of {questions.length}
        </p>
        <span className={cn('inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide', difficultyStyles[difficulty])}>
          {difficulty}
        </span>
      </div>

      <div className="mb-5 h-2 rounded-full bg-gray-200 dark:bg-gray-800">
        <div
          className="h-2 rounded-full bg-red-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h3 className="mb-5 text-xl font-bold text-gray-900 dark:text-white">{question.question}</h3>

      <div className="space-y-3">
        {question.options.map((option, index) => {
          const isCorrect = index === question.correctAnswer
          const isSelected = selected === index
          const showCorrect = selected !== null && isCorrect
          const showWrong = selected !== null && isSelected && !isCorrect

          return (
            <button
              key={`${question.question}-${index}`}
              type="button"
              disabled={selected !== null}
              onClick={() => recordAnswer(index)}
              className={cn(
                'flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200',
                'border-gray-200 bg-white text-gray-800 hover:border-red-300 hover:bg-red-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:hover:border-red-500 dark:hover:bg-red-950/30',
                showCorrect && 'border-green-500 bg-green-50 text-green-800 dark:bg-green-900/20 dark:text-green-300',
                showWrong && 'border-red-500 bg-red-50 text-red-800 dark:bg-red-900/20 dark:text-red-300',
                selected !== null && !showCorrect && !showWrong && 'opacity-90'
              )}
            >
              <span>{option}</span>
              {showCorrect && <CheckCircle2 className="h-4 w-4 text-green-600 dark:text-green-400" />}
              {showWrong && <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />}
            </button>
          )
        })}
      </div>

      {selected !== null && question.explanation && (
        <div className="mt-5 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          <p className="font-semibold text-gray-900 dark:text-white">Explanation</p>
          <p className="mt-2">{question.explanation}</p>
        </div>
      )}

      <div className="mt-6 flex justify-end">
        <Button onClick={handleNext} disabled={selected === null}>
          {isLastQuestion ? 'See Results' : 'Next Question'}
        </Button>
      </div>
    </div>
  )
}