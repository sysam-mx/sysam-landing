import { type Metadata } from 'next'
import { useTranslations } from 'next-intl'
import { getTranslations } from 'next-intl/server'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn } from '@/components/FadeIn'
import { GridList, GridListItem } from '@/components/GridList'
import { GridPattern } from '@/components/GridPattern'
import { PageIntro } from '@/components/PageIntro'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { TagList, TagListItem } from '@/components/TagList'
import imageLaptop from '@/images/laptop.jpg'
import imageMeeting from '@/images/meeting.jpg'
import imageWhiteboard from '@/images/whiteboard.jpg'
import { RootLayout } from '@/components/RootLayout'

function Section({
  title,
  image,
  children,
}: {
  title: string
  image: React.ComponentPropsWithoutRef<typeof StylizedImage>
  children: React.ReactNode
}) {
  return (
    <Container className="group/section [counter-increment:section]">
      <div className="lg:flex lg:items-center lg:justify-end lg:gap-x-8 lg:group-even/section:justify-start xl:gap-x-20">
        <div className="flex justify-center">
          <FadeIn className="w-135 flex-none lg:w-180">
            <StylizedImage
              {...image}
              sizes="(min-width: 1024px) 41rem, 31rem"
              className="justify-center lg:justify-end lg:group-even/section:justify-start"
            />
          </FadeIn>
        </div>
        <div className="mt-12 lg:mt-0 lg:w-148 lg:flex-none lg:group-even/section:order-first">
          <FadeIn>
            <div
              className="font-display text-base font-semibold before:text-neutral-300 before:content-['/_'] after:text-neutral-950 after:content-[counter(section,decimal-leading-zero)]"
              aria-hidden="true"
            />
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-neutral-950 sm:text-4xl">
              {title}
            </h2>
            <div className="mt-6">{children}</div>
          </FadeIn>
        </div>
      </div>
    </Container>
  )
}

function Phase({
  phase,
  image,
  tags = [],
  tagsTitle,
}: {
  phase: string
  image: React.ComponentPropsWithoutRef<typeof StylizedImage>
  tags?: string[]
  tagsTitle?: string
}) {
  const t = useTranslations(`lab.phases.${phase}`)

  return (
    <Section title={t('title')} image={image}>
      <div className="space-y-6 text-base text-neutral-600">
        <p>{t('body')}</p>
      </div>

      {tags.length > 0 && (
        <>
          <h3 className="mt-12 font-display text-base font-semibold text-neutral-950">
            {tagsTitle}
          </h3>
          <TagList className="mt-4">
            {tags.map((tag) => (
              <TagListItem key={tag}>{tag}</TagListItem>
            ))}
          </TagList>
        </>
      )}
    </Section>
  )
}

function Phases() {
  const t = useTranslations('lab.phases')

  const phases: Array<{
    key: string
    image: React.ComponentPropsWithoutRef<typeof StylizedImage>
  }> = [
    { key: 'explore', image: { src: imageWhiteboard } },
    { key: 'validate', image: { src: imageLaptop, shape: 1 } },
    { key: 'design', image: { src: imageMeeting, shape: 2 } },
    { key: 'build', image: { src: imageLaptop } },
    { key: 'launch', image: { src: imageWhiteboard, shape: 1 } },
    { key: 'scale', image: { src: imageMeeting, shape: 2 } },
  ]

  return (
    <div className="mt-24 space-y-24 [counter-reset:section] sm:mt-32 sm:space-y-32 lg:mt-40 lg:space-y-40">
      {phases.map(({ key, image }) => (
        <Phase
          key={key}
          phase={key}
          image={image}
          tags={t.raw(`${key}.tags`) as string[]}
          tagsTitle={t(`${key}.tagsTitle`)}
        />
      ))}
    </div>
  )
}

function Principles() {
  const t = useTranslations('lab.principles')

  return (
    <div className="relative mt-24 pt-24 sm:mt-32 sm:pt-32 lg:mt-40 lg:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[884px] overflow-hidden rounded-t-4xl bg-linear-to-b from-neutral-50">
        <GridPattern
          className="absolute inset-0 h-full w-full mask-[linear-gradient(to_bottom_left,white_40%,transparent_50%)] fill-neutral-100 stroke-neutral-950/5"
          yOffset={-270}
        />
      </div>

      <SectionIntro eyebrow={t('eyebrow')} title={t('title')}>
        <p>{t('intro')}</p>
      </SectionIntro>

      <Container className="mt-24">
        <GridList>
          <GridListItem title={t('items.quality.title')}>
            {t('items.quality.body')}
          </GridListItem>
          <GridListItem title={t('items.scalability.title')}>
            {t('items.scalability.body')}
          </GridListItem>
          <GridListItem title={t('items.reliability.title')}>
            {t('items.reliability.body')}
          </GridListItem>
          <GridListItem title={t('items.innovation.title')}>
            {t('items.innovation.body')}
          </GridListItem>
          <GridListItem title={t('items.userExperience.title')}>
            {t('items.userExperience.body')}
          </GridListItem>
          <GridListItem title={t('items.continuousImprovement.title')}>
            {t('items.continuousImprovement.body')}
          </GridListItem>
        </GridList>
      </Container>
    </div>
  )
}

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('lab.metadata')

  return {
    title: t('title'),
    description: t('description'),
  }
}

export default function Lab() {
  const t = useTranslations('lab.intro')

  return (
    <RootLayout>
      <PageIntro eyebrow={t('eyebrow')} title={t('title')}>
        <p>{t('description')}</p>
      </PageIntro>

      <Phases />

      <Principles />

      <ContactSection />
    </RootLayout>
  )
}
