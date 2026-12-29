import { type Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { PageIntro } from '@/components/PageIntro'
import { SectionIntro } from '@/components/SectionIntro'
import { Border } from '@/components/Border'
import { Logo } from '@/components/Logo'
import { Testimonial } from '@/components/Testimonial'
import { RootLayout } from '@/components/RootLayout'

function MissionVision() {
  const t = useTranslations('about.missionVision')

  return (
    <Container className="mt-16">
      <FadeIn>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Border position="left" className="pl-8">
            <h2 className="font-display text-2xl font-semibold text-neutral-950">
              {t('missionTitle')}
            </h2>
            <p className="mt-4 text-base text-neutral-600">{t('mission')}</p>
          </Border>
          <Border position="left" className="pl-8">
            <h2 className="font-display text-2xl font-semibold text-neutral-950">
              {t('visionTitle')}
            </h2>
            <p className="mt-4 text-base text-neutral-600">{t('vision')}</p>
          </Border>
        </div>
      </FadeIn>
    </Container>
  )
}

function Method() {
  const t = useTranslations('about.method')

  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-24 sm:mt-32 lg:mt-40 lg:py-32">
      <SectionIntro eyebrow={t('eyebrow')} title={t('title')} invert>
        <p>{t('intro')}</p>
      </SectionIntro>
      <Container className="mt-16">
        <GridList>
          {['analysis', 'design', 'construction', 'measurement', 'recalibration', 'iteration'].map(
            (item) => (
              <GridListItem key={item} title={t(`items.${item}.title`)} invert>
                {t(`items.${item}.body`)}
              </GridListItem>
            ),
          )}
        </GridList>
      </Container>
    </div>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('about.metadata')

  return {
    title: t('title'),
    description: t('description'),
  }
}

export default function About() {
  const t = useTranslations('about.intro')
  const tQuote = useTranslations('about')

  return (
    <RootLayout>
      <PageIntro eyebrow={t('eyebrow')} title={t('title')}>
        <p>{t('lead')}</p>
        <div className="mt-10 max-w-2xl space-y-6 text-base">
          <p>{t('p1')}</p>
          <p>{t('p2')}</p>
        </div>
      </PageIntro>

      <MissionVision />

      <Method />

      <Testimonial
        className="mt-24 sm:mt-32 lg:mt-40"
        attribution={<Logo className="h-8 w-auto" />}
      >
        {tQuote('quote')}
      </Testimonial>

      <ContactSection />
    </RootLayout>
  )
}
