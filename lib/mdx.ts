// lib/mdx.ts
import { compileMDX } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import rehypePrettyCode from 'rehype-pretty-code'

const prettyCodeOptions = {
  theme: 'one-dark-pro',
  keepBackground: true,
  defaultLang: 'plaintext',
}

export async function compileMdx(source: string) {
  const compiled = await compileMDX({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
        format: 'mdx',
      },
    },
  })

  return {
    content: compiled.content,
    frontmatter: compiled.frontmatter as Record<string, any>,
  }
}
