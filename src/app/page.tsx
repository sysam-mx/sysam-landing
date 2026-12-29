import { type Metadata } from 'next'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'

import { ContactSection } from '@/components/ContactSection'
import { Container } from '@/components/Container'
import { FadeIn, FadeInStagger } from '@/components/FadeIn'
import { List, ListItem } from '@/components/List'
import { SectionIntro } from '@/components/SectionIntro'
import { StylizedImage } from '@/components/StylizedImage'
import { Testimonial } from '@/components/Testimonial'
import logoTlahtolli from '@/images/products/tlahtolli.svg'
import tlahto from '@/images/products/tlahto.svg'
import logomarkNinemi from '@/images/products/ninemi-logomark.svg'
import imageLaptop from '@/images/laptop.jpg'
import imageMeeting from '@/images/meeting.jpg'
import imageWhiteboard from '@/images/whiteboard.jpg'
import { RootLayout } from '@/components/RootLayout'
import { Logo } from '@/components/Logo'

function Products() {
  const t = useTranslations('home.products')

  return (
    <div className="mt-24 rounded-4xl bg-neutral-950 py-20 sm:mt-32 sm:py-32 lg:mt-56">
      <Container>
        <FadeIn className="flex items-center gap-x-8">
          <h2 className="text-center font-display text-sm font-semibold tracking-wider text-white sm:text-left">
            {t('heading')}
          </h2>
          <div className="h-px flex-auto bg-neutral-800" />
        </FadeIn>
        <FadeInStagger faster>
          <ul
            role="list"
            className="mt-10 grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4"
          >
            <li>
              <FadeIn>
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
              </FadeIn>
            </li>
            <li>
              <FadeIn>
                <span className="flex items-center gap-x-3">
                  <Image
                    src={logomarkNinemi}
                    alt=""
                    aria-hidden={true}
                    className="h-8 w-auto"
                    unoptimized
                  />
                  <span className="font-display text-2xl font-semibold text-white">
                    ninemi.ai
                  </span>
                </span>
              </FadeIn>
            </li>
          </ul>
        </FadeInStagger>
      </Container>
    </div>
  )
}

function Showcase() {
  const t = useTranslations('home.showcase')

  const cards = [
    {
      href: '/projects/tlahtolli-ai',
      logo: tlahto,
      logoAlt: 'tlahtolli.ai',
      logoClass: 'h-12 w-auto',
      meta: t('tlahtolli.meta'),
      title: t('tlahtolli.title'),
      description: t('tlahtolli.description'),
    },
    {
      href: '/projects/ninemi-ai',
      logo: logomarkNinemi,
      logoAlt: 'ninemi.ai',
      logoClass: 'h-16 w-16',
      meta: t('ninemi.meta'),
      title: t('ninemi.title'),
      description: t('ninemi.description'),
    },
  ]

  return (
    <>
      <SectionIntro title={t('title')} className="mt-24 sm:mt-32 lg:mt-40">
        <p>{t('intro')}</p>
      </SectionIntro>
      <Container className="mt-16">
        <FadeInStagger className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {cards.map((card) => (
            <FadeIn key={card.href} className="flex">
              <article className="relative flex w-full flex-col rounded-3xl p-6 ring-1 ring-neutral-950/5 transition hover:bg-neutral-50 sm:p-8">
                <h3>
                  <Link href={card.href}>
                    <span className="absolute inset-0 rounded-3xl" />
                    <Image
                      src={card.logo}
                      alt={card.logoAlt}
                      className={card.logoClass}
                      unoptimized
                    />
                  </Link>
                </h3>
                <p className="mt-6 flex gap-x-2 text-sm text-neutral-950">
                  <span className="font-semibold">{card.meta}</span>
                  <span className="text-neutral-300" aria-hidden="true">
                    /
                  </span>
                  <span>{t('caseStudyLabel')}</span>
                </p>
                <p className="mt-6 font-display text-2xl font-semibold text-neutral-950">
                  {card.title}
                </p>
                <p className="mt-4 text-base text-neutral-600">
                  {card.description}
                </p>
              </article>
            </FadeIn>
          ))}
          <FadeIn className="flex">
            <article className="relative flex w-full flex-col justify-center rounded-3xl border border-dashed border-neutral-300 p-6 sm:p-8">
              <p className="font-display text-2xl font-semibold text-neutral-950">
                {t('teaser.title')}
              </p>
              <p className="mt-4 text-base text-neutral-600">
                {t('teaser.description')}
              </p>
            </article>
          </FadeIn>
        </FadeInStagger>
      </Container>
    </>
  )
}

function TeamMessage() {
  const t = useTranslations('home.teamMessage')

  return (
    <Testimonial
      className="mt-24 sm:mt-32 lg:mt-40"
      attribution={
        <Logo className="h-8 w-auto" />
      }
    >
      {t('quote')}
    </Testimonial>
  )
}

function Services() {
  const t = useTranslations('home.services')

  return (
    <>
      <SectionIntro
        eyebrow={t('eyebrow')}
        title={t('title')}
        className="mt-24 sm:mt-32 lg:mt-40"
      >
        <p>{t('intro')}</p>
      </SectionIntro>
      <Container className="mt-16">
        <div className="lg:flex lg:items-center lg:justify-end">
          <div className="flex justify-center lg:w-1/2 lg:justify-end lg:pr-12">
            <FadeIn className="w-135 flex-none lg:w-180">
              <StylizedImage
                src={imageLaptop}
                images={[
                  { src: imageLaptop },
                  { src: imageMeeting },
                  { src: imageWhiteboard },
                ]}
                sizes="(min-width: 1024px) 41rem, 31rem"
                className="justify-center lg:justify-end"
              />
            </FadeIn>
          </div>
          <List className="mt-16 lg:mt-0 lg:w-1/2 lg:min-w-132 lg:pl-4">
            <ListItem title={t('items.strategy.title')}>
              {t('items.strategy.description')}
            </ListItem>
            <ListItem title={t('items.products.title')}>
              {t('items.products.description')}
            </ListItem>
            <ListItem title={t('items.ai.title')}>
              {t('items.ai.description')}
            </ListItem>
            <ListItem title={t('items.modernization.title')}>
              {t('items.modernization.description')}
            </ListItem>
          </List>
        </div>
      </Container>
    </>
  )
}

export const metadata: Metadata = {
  description:
    'We are a development studio working at the intersection of design and technology.',
}

function Hero() {
  let t = useTranslations('home.hero')

  return (
    <Container className="mt-24 sm:mt-32 md:mt-56">
      <FadeIn className="max-w-3xl">
        <p className="font-display text-sm font-semibold tracking-widest text-neutral-600 uppercase">
          {t('eyebrow')}
        </p>
        <h1 className="mt-4 font-display text-5xl font-medium tracking-tight text-balance text-neutral-950 sm:text-7xl">
          {t('title')}
        </h1>
        <p className="mt-6 text-xl text-neutral-600">{t('description')}</p>
      </FadeIn>
    </Container>
  )
}

export default async function Home() {
  return (
    <RootLayout>
      <Hero />

      <Products />

      <Showcase />

      <TeamMessage />

      <Services />

      <ContactSection />
    </RootLayout>
  )
}
