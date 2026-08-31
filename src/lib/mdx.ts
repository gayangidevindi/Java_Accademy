import fs from 'fs'
import path from 'path'

const contentDir = path.join(process.cwd(), 'src/content')

export function getLessonSlugs(moduleSlug: string): string[] {
  const dir = path.join(contentDir, moduleSlug)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.mdx'))
    .map((f) => f.replace(/^\d+-/, '').replace(/\.mdx$/, ''))
}

export function getLessonFilePath(moduleSlug: string, lessonSlug: string): string | null {
  const dir = path.join(contentDir, moduleSlug)
  if (!fs.existsSync(dir)) return null
  const file = fs.readdirSync(dir).find((f) => f.endsWith(`-${lessonSlug}.mdx`) || f === `${lessonSlug}.mdx`)
  return file ? path.join(dir, file) : null
}