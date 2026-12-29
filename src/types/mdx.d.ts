declare module '*.mdx' {
  import type { MDXProps } from 'mdx/types'
  import type { JSX } from 'react'

  export default function MDXContent(props: MDXProps): JSX.Element
  export const caseStudy: {
    date: string
    client: string
    title: string
    description: string
    summary: Array<string>
    logo: unknown
    image: unknown
    service: string
  }
  export const article: unknown
  export const metadata: unknown
}
