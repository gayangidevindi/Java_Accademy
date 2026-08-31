'use client'

import { useState, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { MODULES } from '@/lib/constants'
import Link from 'next/link'

export default function SearchModal() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setOpen(true)
      }
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const results = MODULES.flatMap((mod) =>
    mod.topics
      .filter((t) => t.title.toLowerCase().includes(query.toLowerCase()))
      .map((t) => ({ ...t, moduleSlug: mod.slug, moduleTitle: mod.title }))
  ).slice(0, 8)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-500 hover:border-gray-400 dark:border-gray-700"
      >
        <Search className="h-4 w-4" />
        Search
        <kbd className="ml-4 rounded bg-gray-100 px-1.5 py-0.5 text-xs dark:bg-gray-800">⌘K</kbd>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-24">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-2xl dark:bg-gray-900">
            <div className="flex items-center gap-2 border-b border-gray-200 p-4 dark:border-gray-800">
              <Search className="h-5 w-5 text-gray-400" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tutorials..."
                className="flex-1 bg-transparent outline-none dark:text-white"
              />
              <button onClick={() => setOpen(false)}>
                <X className="h-5 w-5 text-gray-400" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto p-2">
              {results.map((r) => (
                <Link
                  key={`${r.moduleSlug}-${r.slug}`}
                  href={`/${r.moduleSlug}/${r.slug}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg p-3 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <p className="font-medium dark:text-white">{r.title}</p>
                  <p className="text-xs text-gray-500">{r.moduleTitle}</p>
                </Link>
              ))}
              {query && results.length === 0 && (
                <p className="p-4 text-center text-sm text-gray-500">No results found</p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}