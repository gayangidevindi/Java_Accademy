'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from 'lucide-react'
import { Topic } from '@/lib/types'
import { useProgress } from '@/hooks/useProgress'
import Button from '@/components/ui/Button'

interface LessonNavProps {
  moduleSlug: string
  currentTopic: Topic
  prevTopic?: Topic
  nextTopic?: Topic
}

export default function LessonNav({ moduleSlug, currentTopic, prevTopic, nextTopic }: LessonNavProps) {
  const { isComplete, toggleComplete, isLoaded } = useProgress()
  const lessonKey = `${moduleSlug}/${currentTopic.slug}`
  const done = isLoaded && isComplete(lessonKey)

  return (
    <div className="mt-12 border-t border-gray-200 pt-6 dark:border-gray-800">
      <button
        onClick={() => toggleComplete(lessonKey)}
        className="mb-6 flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-red-600 dark:text-gray-400"
      >
        {done ? (
          <>
            <CheckCircle2 className="h-5 w-5 text-green-500" /> Marked as complete
          </>
        ) : (
          <>
            <Circle className="h-5 w-5" /> Mark as complete
          </>
        )}
      </button>

      <div className="flex items-center justify-between gap-4">
        {prevTopic ? (
          <Link href={`/${moduleSlug}/${prevTopic.slug}`}>
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" /> {prevTopic.title}
            </Button>
          </Link>
        ) : (
          <div />
        )}

        {nextTopic && (
          <Link href={`/${moduleSlug}/${nextTopic.slug}`}>
            <Button variant="primary">
              {nextTopic.title} <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  )
}