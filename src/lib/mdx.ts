import { type ImageProps } from 'next/image'
import glob from 'fast-glob'
// Case studies are registered statically instead of scanning the filesystem:
// serverless bundles do not ship `src/app`, so a runtime glob finds nothing.
import { caseStudy as ninemiEn } from '@/app/projects/ninemi-ai/content.en.mdx'
import { caseStudy as ninemiEs } from '@/app/projects/ninemi-ai/content.es.mdx'
import { caseStudy as tlahtolliEn } from '@/app/projects/tlahtolli-ai/content.en.mdx'
import { caseStudy as tlahtolliEs } from '@/app/projects/tlahtolli-ai/content.es.mdx'

async function loadEntries<T extends { date: string }>(
  directory: string,
  metaName: string,
  filename = 'page.mdx',
): Promise<Array<MDXEntry<T>>> {
  return (
    await Promise.all(
      (await glob(`**/${filename}`, { cwd: `src/app/${directory}` })).map(
        async (file) => {
          let metadata = (await import(`../app/${directory}/${file}`))[
            metaName
          ] as T
          return {
            ...metadata,
            metadata,
            href: `/${directory}/${file.slice(0, -(filename.length + 1))}`,
          }
        },
      ),
    )
  ).sort((a, b) => b.date.localeCompare(a.date))
}

type ImagePropsWithOptionalAlt = Omit<ImageProps, 'alt'> & { alt?: string }

export type MDXEntry<T> = T & { href: string; metadata: T }

export interface Article {
  date: string
  title: string
  description: string
  author: {
    name: string
    role: string
    image: ImagePropsWithOptionalAlt
  }
}

export interface CaseStudy {
  date: string
  client: string
  title: string
  description: string
  summary: Array<string>
  logo: ImageProps['src']
  image: ImagePropsWithOptionalAlt
  service: string
  testimonial: {
    author: {
      name: string
      role: string
    }
    content: string
  }
}

export function loadArticles() {
  return loadEntries<Article>('blog', 'article')
}

const caseStudyRegistry: Array<{
  slug: string
  es: CaseStudy
  en: CaseStudy
}> = [
  { slug: 'tlahtolli-ai', es: tlahtolliEs as CaseStudy, en: tlahtolliEn as CaseStudy },
  { slug: 'ninemi-ai', es: ninemiEs as CaseStudy, en: ninemiEn as CaseStudy },
]

export function loadCaseStudies(locale: string): Array<MDXEntry<CaseStudy>> {
  let lang: 'en' | 'es' = locale.startsWith('en') ? 'en' : 'es'
  return caseStudyRegistry
    .map((entry) => {
      let metadata = entry[lang]
      return { ...metadata, metadata, href: `/projects/${entry.slug}` }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}
