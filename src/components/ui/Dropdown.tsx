'use client'

import { useState, useRef, useEffect, ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface DropdownItem {
  label: string
  href: string
  number?: number
}

interface DropdownProps {
  label: string
  icon?: ReactNode
  items: DropdownItem[]
  headerTitle?: string
  headerSubtitle?: string
}

export default function Dropdown({ label, icon, items, headerTitle, headerSubtitle }: DropdownProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-gray-700 hover:text-red-600 dark:text-gray-300',
          open && 'text-red-600'
        )}
      >
        {icon}
        {label}
        <ChevronDown className={cn('h-4 w-4 transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[500px] rounded-xl border border-gray-200 bg-white p-6 shadow-xl dark:border-gray-800 dark:bg-gray-900">
          {headerTitle && (
            <div className="mb-4 flex items-center gap-3 rounded-lg bg-red-600 p-4 text-white">
              {icon}
              <div>
                <p className="font-bold">{headerTitle}</p>
                {headerSubtitle && <p className="text-sm text-red-100">{headerSubtitle}</p>}
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                {item.number && (
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-semibold dark:bg-gray-800">
                    {item.number}
                  </span>
                )}
                <span className="text-sm text-gray-700 dark:text-gray-300">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}