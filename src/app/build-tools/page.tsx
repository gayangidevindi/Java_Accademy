import { redirect } from 'next/navigation'
import { MODULES } from '@/lib/constants'

export default function BuildToolsIndexPage() {
  const mod = MODULES.find((m) => m.slug === 'build-tools')!
  redirect(`/build-tools/${mod.topics[0].slug}`)
}