// lib/posts.ts
import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export function getPostSlugs() {
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => file.replace(/\.mdx$/, ''))
}

export function getPostSourceBySlug(slug: string) {
  const fullPath = path.join(BLOG_DIR, `${slug}.mdx`)
  return fs.readFileSync(fullPath, 'utf8')
}

export function getAllPostsMeta() {
  const slugs = getPostSlugs()

  const posts = slugs.map((slug) => {
    const source = getPostSourceBySlug(slug)
    const { data } = matter(source)

    return {
      slug,
      title: data.title as string,
      date: data.date as string,
      summary: data.summary as string,
      tags: (data.tags || []) as string[],
    }
  })

  // 按日期倒序
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export function getLatestPosts(limit: number = 3) {
  const all = getAllPostsMeta()
  return all.slice(0, limit)
}
