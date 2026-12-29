import { useId } from 'react'
import clsx from 'clsx'

export function Logomark({
  invert = false,
  filled = false,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & {
  invert?: boolean
  filled?: boolean
}) {
  let id = useId()

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" {...props}>
      <g clipPath={`url(#${id}-clip-bottom)`}>
        <rect
          className={clsx(
            'h-8 transition-all duration-300',
            invert ? 'fill-white' : 'fill-neutral-950',
            filled ? 'w-8' : 'w-0 group-hover/logo:w-8',
          )}
        />
      </g>
      <g clipPath={`url(#${id}-clip-top)`}>
        <g transform="translate(32 0) scale(-1 1)">
          <rect
            className={clsx(
              'h-8 transition-all duration-300',
              invert ? 'fill-white' : 'fill-neutral-950',
              filled ? 'w-8' : 'w-0 group-hover/logo:w-8',
            )}
          />
        </g>
      </g>
      {[`-1.625`, `11.865`].map((ty) => (
        <use
          key={ty}
          href={`#${id}-path`}
          transform={`translate(5.12 ${ty}) scale(0.68)`}
          className={invert ? 'stroke-white' : 'stroke-neutral-950'}
          fill="none"
          strokeWidth="1.5"
        />
      ))}
      <defs>
        <path
          id={`${id}-path`}
          d="M3.25 26v.75H7c1.305 0 2.384-.21 3.346-.627.96-.415 1.763-1.02 2.536-1.752.695-.657 1.39-1.443 2.152-2.306l.233-.263c.864-.975 1.843-2.068 3.071-3.266 1.209-1.18 2.881-1.786 4.621-1.786h5.791V5.25H25c-1.305 0-2.384.21-3.346.627-.96.415-1.763 1.02-2.536 1.751-.695.658-1.39 1.444-2.152 2.307l-.233.263c-.864.975-1.843 2.068-3.071 3.266-1.209 1.18-2.881 1.786-4.621 1.786H3.25V26Z"
        />
        <clipPath id={`${id}-clip-top`}>
          <use href={`#${id}-path`} transform="translate(5.12 -1.625) scale(0.68)" />
        </clipPath>
        <clipPath id={`${id}-clip-bottom`}>
          <use href={`#${id}-path`} transform="translate(5.12 11.865) scale(0.68)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function Logo({
  className,
  invert = false,
  filled = false,
  fillOnHover = false,
  ...props
}: React.ComponentPropsWithoutRef<'svg'> & {
  invert?: boolean
  filled?: boolean
  fillOnHover?: boolean
}) {
  return (
    <svg
      viewBox="0 0 130 32"
      aria-hidden="true"
      className={clsx(fillOnHover && 'group/logo', className)}
      {...props}
    >
      <Logomark
        preserveAspectRatio="xMinYMid meet"
        invert={invert}
        filled={filled}
      />
      <text
        x="42"
        y="23.5"
        textLength="82"
        lengthAdjust="spacingAndGlyphs"
        fontSize="23"
        className={clsx(
          'font-display font-semibold',
          invert ? 'fill-white' : 'fill-neutral-950',
        )}
      >
        SySAM
      </text>
    </svg>
  )
}
