import { redirect } from 'next/navigation'
import { MODULES } from '@/lib/constants'

export default function MicroservicesIndexPage() {
  const mod = MODULES.find((m) => m.slug === 'microservices')!
  redirect(`/microservices/${mod.topics[0].slug}`)
}