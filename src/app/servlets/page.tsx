import { redirect } from 'next/navigation'
import { MODULES } from '@/lib/constants'

export default function ServletsIndexPage() {
  const mod = MODULES.find((m) => m.slug === 'servlets')!
  redirect(`/servlets/${mod.topics[0].slug}`)
}