import { redirect } from 'next/navigation'
import { MODULES } from '@/lib/constants'

export default function JdbcIndexPage() {
  const mod = MODULES.find((m) => m.slug === 'jdbc')!
  redirect(`/jdbc/${mod.topics[0].slug}`)
}