import Link from 'next/link'
import { ArrowRight, LucideIcon } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/Card'

interface TopicCardProps {
  title: string
  description: string
  href: string
  icon: React.ReactNode
}

export default function TopicCard({ title, description, href, icon }: TopicCardProps) {
  return (
    <Card className="flex flex-col justify-between transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-600 text-white">
          {icon}
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter>
        <Link
          href={href}
          className="flex items-center gap-1.5 font-medium text-red-600 hover:gap-2.5 transition-all"
        >
          Start Learning <ArrowRight className="h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  )
}