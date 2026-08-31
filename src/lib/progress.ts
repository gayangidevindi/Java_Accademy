import { ProgressState } from './types'

const STORAGE_KEY = 'java-academy-progress'

export function getProgress(): ProgressState {
  if (typeof window === 'undefined') return {}
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : {}
}

export function markComplete(lessonSlug: string) {
  const progress = getProgress()
  progress[lessonSlug] = true
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  return progress
}

export function markIncomplete(lessonSlug: string) {
  const progress = getProgress()
  delete progress[lessonSlug]
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  return progress
}

export function isComplete(lessonSlug: string): boolean {
  const progress = getProgress()
  return !!progress[lessonSlug]
}

export function getModuleProgress(lessonSlugs: string[]): number {
  const progress = getProgress()
  const completed = lessonSlugs.filter((slug) => progress[slug]).length
  return lessonSlugs.length === 0 ? 0 : Math.round((completed / lessonSlugs.length) * 100)
}