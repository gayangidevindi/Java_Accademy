import { notFound } from 'next/navigation'
import { MODULES } from '@/lib/constants'
import { getLessonFilePath } from '@/lib/mdx'
import LessonNav from '@/components/tutorial/LessonNav'
import TableOfContents from '@/components/tutorial/TableOfContents'
import fs from 'fs'
import { compileMDX } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import remarkGfm from 'remark-gfm'
import { useMDXComponents } from '../../../../mdx-components'
import AIQuiz from '@/components/tutorial/AIQuiz'

const MODULE_SLUG = 'core-java' // change to 'servlets' / 'jdbc' in those files

export function generateStaticParams() {
  const mod = MODULES.find((m) => m.slug === MODULE_SLUG)!
  return mod.topics.map((t) => ({ slug: t.slug }))
}

export default async function LessonPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params // <-- await it here

  const mod = MODULES.find((m) => m.slug === MODULE_SLUG)!
  const topicIndex = mod.topics.findIndex((t) => t.slug === slug)
  if (topicIndex === -1) notFound()

  const currentTopic = mod.topics[topicIndex]
  const prevTopic = mod.topics[topicIndex - 1]
  const nextTopic = mod.topics[topicIndex + 1]

  const filePath = getLessonFilePath(MODULE_SLUG, slug)
  let content: React.ReactNode

  if (filePath && fs.existsSync(filePath)) {
    const source = fs.readFileSync(filePath, 'utf-8')
    const { content: mdxContent } = await compileMDX({
      source,
      components: useMDXComponents({}),
      options: {
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [rehypeSlug, rehypeAutolinkHeadings],
        },
      },
    })
    content = mdxContent
  } else {
    content = <p className="text-gray-500">Content coming soon for “{currentTopic.title}”.</p>
  }

  return (
    <div className="flex gap-8">
      <article className="min-w-0 flex-1">
        <p className="mb-2 text-sm font-medium text-red-600">
          {mod.title} · Lesson {currentTopic.order}
        </p>
        <h1 className="mb-6 text-4xl font-extrabold">{currentTopic.title}</h1>
        {content}
        <div className="mt-8">
          <AIQuiz moduleTitle={mod.title} topicTitle={currentTopic.title} moduleSlug={mod.slug} topicSlug={currentTopic.slug} />
        </div>
        <LessonNav moduleSlug={MODULE_SLUG} currentTopic={currentTopic} prevTopic={prevTopic} nextTopic={nextTopic} />
      </article>
      <TableOfContents />
    </div>
  )
}