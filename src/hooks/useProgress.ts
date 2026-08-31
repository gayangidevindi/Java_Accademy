'use client'

import { useLocalStorage } from './useLocalStorage'
import { ProgressState } from '@/lib/types'

export function useProgress() {
  const { value: progress, setValue: setProgress, isLoaded } = useLocalStorage<ProgressState>(
    'java-academy-progress',
    {}
  )

  const markComplete = (lessonSlug: string) => {
    setProgress((prev) => ({ ...prev, [lessonSlug]: true }))
  }

  const markIncomplete = (lessonSlug: string) => {
    setProgress((prev) => {
      const next = { ...prev }
      delete next[lessonSlug]
      return next
    })
  }

  const toggleComplete = (lessonSlug: string) => {
    if (progress[lessonSlug]) {
      markIncomplete(lessonSlug)
    } else {
      markComplete(lessonSlug)
    }
  }

  const isComplete = (lessonSlug: string) => !!progress[lessonSlug]

  const getModuleProgress = (lessonSlugs: string[]) => {
    if (lessonSlugs.length === 0) return 0
    const completed = lessonSlugs.filter((slug) => progress[slug]).length
    return Math.round((completed / lessonSlugs.length) * 100)
  }

  return { progress, isLoaded, markComplete, markIncomplete, toggleComplete, isComplete, getModuleProgress }
}