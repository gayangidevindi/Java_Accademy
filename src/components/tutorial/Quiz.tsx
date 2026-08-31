'use client'

import { useState } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { QuizQuestion } from '@/lib/types'
import { cn } from '@/lib/utils'
import Button from '@/components/ui/Button'

export default function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[current]

  const handleSelect = (index: number) => {
    if (selected !== null) return
    setSelected(index)
    if (index === question.correctAnswer) setScore((s) => s + 1)
  }

  const handleNext = () => {
    if (current + 1 < questions.length) {
      setCurrent((c) => c + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrent(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <div className="my-6 rounded-xl border border-gray-200 p-6 text-center dark:border-gray-800">
        <p className="text-2xl font-bold">
          You scored {score} / {questions.length}
        </p>
        <Button className="mt-4" onClick={handleRestart}>
          Retry Quiz
        </Button>
      </div>
    )
  }

  return (
    <div className="my-6 rounded-xl border border-gray-200 p-6 dark:border-gray-800">
      <p className="mb-1 text-xs font-medium uppercase tracking-wide text-gray-500">
        Question {current + 1} of {questions.length}
      </p>
      <p className="mb-4 text-lg font-semibold">{question.question}</p>

      <div className="space-y-2">
        {question.options.map((option, index) => {
          const isCorrect = index === question.correctAnswer
          const isSelected = index === selected
          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              className={cn(
                'flex w-full items-center justify-between rounded-lg border px-4 py-3 text-left text-sm transition-colors',
                selected === null && 'hover:border-red-400 dark:border-gray-700',
                selected !== null && isCorrect && 'border-green-500 bg-green-50 dark:bg-green-900/20',
                selected !== null && isSelected && !isCorrect && 'border-red-500 bg-red-50 dark:bg-red-900/20',
                selected !== null && !isSelected && !isCorrect && 'border-gray-200 dark:border-gray-800'
              )}
            >
              {option}
              {selected !== null && isCorrect && <CheckCircle2 className="h-4 w-4 text-green-500" />}
              {selected !== null && isSelected && !isCorrect && <XCircle className="h-4 w-4 text-red-500" />}
            </button>
          )
        })}
      </div>

      {selected !== null && question.explanation && (
        <p className="mt-4 rounded-lg bg-gray-50 p-3 text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-400">
          {question.explanation}
        </p>
      )}

      {selected !== null && (
        <Button className="mt-4" onClick={handleNext}>
          {current + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}
        </Button>
      )}
    </div>
  )
}