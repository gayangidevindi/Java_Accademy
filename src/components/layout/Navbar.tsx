'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Code2, Server, Database, Layers, Package, Braces, Menu, Sun, Moon } from 'lucide-react'
import Dropdown from '@/components/ui/Dropdown'
import SearchModal from '@/components/ui/SearchModal'
import { MODULES } from '@/lib/constants'
import { useTheme } from '@/hooks/useTheme'

const ICONS: Record<string, React.ReactNode> = {
  Code2: <Code2 className="h-5 w-5" />,
  Server: <Server className="h-5 w-5" />,
  Database: <Database className="h-5 w-5" />,
  Layers: <Layers className="h-5 w-5" />,
  Package: <Package className="h-5 w-5" />,
  Braces: <Braces className="h-5 w-5" />,
}

interface NavbarProps {
  onMobileMenuToggle?: () => void
}

export default function Navbar({ onMobileMenuToggle }: NavbarProps) {
  const { theme, toggleTheme, mounted } = useTheme()

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-red-500">
            <Code2 className="h-5 w-5 text-red-600" />
          </div>
          <div>
            <p className="text-lg font-bold leading-tight">
              Java <span className="text-red-600">Academy</span>
            </p>
            <p className="text-xs text-gray-500">Master Java Development</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {MODULES.map((mod) => (
            <Dropdown
              key={mod.id}
              label={mod.title}
              icon={ICONS[mod.icon]}
              headerTitle={mod.title}
              headerSubtitle={`${mod.topics.length} Topics to Master`}
              items={mod.topics.map((t) => ({
                label: t.title,
                href: `/${mod.slug}/${t.slug}`,
                number: t.order,
              }))}
            />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <SearchModal />
          </div>
          {mounted && (
            <button
              onClick={toggleTheme}
              className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
          )}
          <button
            onClick={onMobileMenuToggle}
            className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}