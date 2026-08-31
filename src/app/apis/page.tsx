import { redirect } from 'next/navigation'
import { MODULES } from '@/lib/constants'

export default function ApisIndexPage() {
  const mod = MODULES.find((m) => m.slug === 'apis')!
  redirect(`/apis/${mod.topics[0].slug}`)
}