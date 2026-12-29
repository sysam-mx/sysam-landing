import { type Metadata } from 'next'
import { getLocale } from 'next-intl/server'

import EsContent, { caseStudy as caseStudyEs } from './content.es.mdx'
import EnContent, { caseStudy as caseStudyEn } from './content.en.mdx'

export async function generateMetadata(): Promise<Metadata> {
  let locale = await getLocale()
  let caseStudy = locale === 'es' ? caseStudyEs : caseStudyEn
  return {
    title: `${caseStudy.client} — Sysam`,
    description: caseStudy.description,
  }
}

export default async function CaseStudyPage() {
  let locale = await getLocale()
  let Content = locale === 'es' ? EsContent : EnContent
  return <Content />
}
