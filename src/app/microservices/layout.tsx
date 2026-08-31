'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import MobileNav from '@/components/layout/MobileNav'
import Sidebar from '@/components/layout/Sidebar'
import { MODULES } from '@/lib/constants'

export default function MicroservicesLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const mod = MODULES.find((m) => m.slug === 'microservices')!

  return (
    <>
      <Navbar onMobileMenuToggle={() => setMobileOpen(true)} />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="mx-auto flex max-w-7xl">
        <div className="hidden lg:block">
          <Sidebar module={mod} />
        </div>
        <main className="min-w-0 flex-1 px-4 py-8 lg:px-8">{children}</main>
      </div>
    </>
  )
}