'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import { MODULES } from '@/lib/constants'
import { cn } from '@/lib/utils'

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export default function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 lg:hidden',
        open ? 'pointer-events-auto' : 'pointer-events-none'
      )}
    >
      <div
        className={cn(
          'absolute inset-0 bg-black/50 transition-opacity',
          open ? 'opacity-100' : 'opacity-0'
        )}
        onClick={onClose}
      />
      <div
        className={cn(
          'absolute right-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-white p-6 shadow-xl transition-transform dark:bg-gray-900',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="mb-6 flex items-center justify-between">
          <p className="text-lg font-bold">Menu</p>
          <button onClick={onClose}>
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6">
          {MODULES.map((mod) => (
            <div key={mod.id}>
              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-red-600">
                {mod.title}
              </p>
              <div className="space-y-1">
                {mod.topics.map((topic) => (
                  <Link
                    key={topic.id}
                    href={`/${mod.slug}/${topic.slug}`}
                    onClick={onClose}
                    className="block rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
                  >
                    {topic.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}