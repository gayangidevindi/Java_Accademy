'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface Heading {
  id: string
  text: string
  level: number
}

export default function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([])
  const [activeId, setActiveId] = useState('')

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('article h2, article h3'))
    const items: Heading[] = elements.map((el) => ({
      id: el.id,
      text: el.textContent ?? '',
      level: el.tagName === 'H2' ? 2 : 3,
    }))
    setHeadings(items)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '0px 0px -70% 0px' }
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  if (headings.length === 0) return null

  return (
    <div className="sticky top-20 hidden w-64 shrink-0 xl:block">
      <p className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">On this page</p>
      <ul className="space-y-2 border-l border-gray-200 dark:border-gray-800">
        {headings.map((h) => (
          <li key={h.id} style={{ paddingLeft: h.level === 3 ? '1.5rem' : '1rem' }}>
            <a
              href={`#${h.id}`}
              className={cn(
                'block border-l-2 -ml-px pl-3 text-sm transition-colors',
                activeId === h.id
                  ? 'border-red-600 font-medium text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-800 dark:hover:text-gray-300'
              )}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}