// Hidden for now — not imported anywhere.
// The lab products logo grid is preserved for the future: once sysam has more
// projects to show (3+), import <ProductsGrid /> in ./page.tsx and render it
// between <Quote /> and <ContactSection />. Add each new product as a tile
// in the grid below.

import Image from 'next/image'

import { Border } from '@/components/Border'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import logoTlahtolli from '@/images/products/tlahtolli.svg'
import tlahto from '@/images/products/tlahto.svg'
import logomarkNinemi from '@/images/products/ninemi-logomark.svg'
import { useTranslations } from 'next-intl'

export function ProductsGrid() {
  const t = useTranslations('projects.products')

  return (
    <Container className="mt-24 sm:mt-32 lg:mt-40">
      <FadeIn>
        <h2 className="font-display text-2xl font-semibold text-neutral-950">
          {t('heading')}
        </h2>
      </FadeIn>
      <FadeInStagger className="mt-10" faster>
        <Border as={FadeIn} />
        <ul
          role="list"
          className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-4"
        >
          <li className="group">
            <FadeIn className="overflow-hidden">
              <Border className="pt-12 group-nth-[-n+2]:-mt-px sm:group-nth-3:-mt-px lg:group-nth-4:-mt-px">
                <a
                  href="https://tlahtolli.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 transition-opacity hover:opacity-80"
                >
                  <Image
                    src={tlahto}
                    alt=""
                    aria-hidden={true}
                    className="h-9 w-auto"
                    unoptimized
                  />
                  <Image
                    src={logoTlahtolli}
                    alt="tlahtolli.ai"
                    className="h-7 w-auto"
                    unoptimized
                  />
                </a>
              </Border>
            </FadeIn>
          </li>
          <li className="group">
            <FadeIn className="overflow-hidden">
              <Border className="pt-12 group-nth-[-n+2]:-mt-px sm:group-nth-3:-mt-px lg:group-nth-4:-mt-px">
                <div className="flex items-center gap-x-3">
                  <Image
                    src={logomarkNinemi}
                    alt=""
                    aria-hidden={true}
                    className="h-8 w-auto"
                    unoptimized
                  />
                  <span className="font-display text-2xl font-semibold text-neutral-950">
                    ninemi.ai
                  </span>
                </div>
              </Border>
            </FadeIn>
          </li>
        </ul>
      </FadeInStagger>
    </Container>
  )
}
