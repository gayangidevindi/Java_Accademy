'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { CheckCircle2, Circle } from 'lucide-react'
import { Module } from '@/lib/types'
import { useProgress } from '@/hooks/useProgress'
import { cn } from '@/lib/utils'
import ProgressBar from '@/components/ui/ProgressBar'

export default function Sidebar({ module }: { module: Module }) {
  const pathname = usePathname()
  const { isComplete, getModuleProgress, isLoaded } = useProgress()

  const lessonSlugs = module.topics.map((t) => `${module.slug}/${t.slug}`)
  const progressPercent = isLoaded ? getModuleProgress(lessonSlugs) : 0

  return (
    <aside className="sticky top-16 h-[calc(100vh-4rem)] w-72 shrink-0 overflow-y-auto border-r border-gray-200 p-6 dark:border-gray-800">
      <h2 className="mb-1 text-lg font-bold">{module.title}</h2>
      <p className="mb-4 text-sm text-gray-500">{module.description}</p>

      {isLoaded && (
        <div className="mb-6">
          <ProgressBar value={progressPercent} />
        </div>
      )}

      <nav className="space-y-1">
        {module.topics.map((topic) => {
          const href = `/${module.slug}/${topic.slug}`
          const active = pathname === href
          const done = isComplete(`${module.slug}/${topic.slug}`)

          return (
            <Link
              key={topic.id}
              href={href}
              className={cn(
                'flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-red-50 font-medium text-red-700 dark:bg-red-900/20 dark:text-red-400'
                  : 'text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800'
              )}
            >
              {done ? (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-green-500" />
              ) : (
                <Circle className="h-4 w-4 shrink-0 text-gray-300" />
              )}
              <span>
                {topic.order}. {topic.title}
              </span>
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}