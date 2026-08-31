'use client'

import { useState } from 'react'
import { redirect } from 'next/navigation'
import { MODULES } from '@/lib/constants'

export default function CoreJavaIndexPage() {
  const mod = MODULES.find((m) => m.slug === 'core-java')!
  redirect(`/core-java/${mod.topics[0].slug}`)
}