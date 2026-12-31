import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useLayoutEffect, useMemo, useRef, useState } from 'react'

export interface ScrollTypographyProps {
  /** Text shown in the scrolling band. */
  text?: string
  /** Section height in viewport heights. */
  scrollHeight?: number
  /** Initial horizontal offset, as a percentage of the viewport width. */
  startX?: number
  /** Final horizontal offset, in viewport widths (negative moves left). */
  endX?: number
  /** Fixed reveal line, as a fraction of viewport width (0–1). */
  revealPosition?: number
  /** Horizontal travel, in pixels, over which each letter rises. */
  revealDistance?: number
  /** Font size in viewport-width units. */
  fontSize?: number
  /** Optional Tailwind classes for the section and typography. */
  className?: string
  textClassName?: string
}

interface LetterProps {
  character: string
  offset: number
  progress: MotionValue<number>
  startOffset: number
  endOffset: number
  revealX: number
  revealDistance: number
}

function ScrollLetter({
  character,
  offset,
  progress,
  startOffset,
  endOffset,
  revealX,
  revealDistance,
}: LetterProps) {
  const travelDistance = Math.max(1, startOffset - endOffset)

  // The letter starts revealing exactly when its left edge reaches the
  // fixed reveal line. It finishes after moving revealDistance pixels left.
  const revealDuration = revealDistance / travelDistance
  const revealStart = (startOffset + offset - revealX) / travelDistance
  const revealEnd = revealStart + revealDistance / travelDistance

  const y = useTransform(progress, [revealStart, revealEnd], ['110%', '0%'], {
    clamp: true,
  })

  return (
    <span className="inline-block shrink-0 overflow-hidden pointer-events-none align-bottom py-[0.12em] px-[0.05em]">
      <motion.span className="inline-block" style={{ y }}>
        {character === ' ' ? '\u00A0' : character}
      </motion.span>
    </span>
  )
}

/**
 * A scroll-linked kinetic typography band.
 * Letters rise from below as they pass a fixed reveal line in the viewport.
 */
export function ScrollTypography({
  text = '',
  scrollHeight = 250,
  startX = 100,
  endX,
  revealPosition = 0.82,
  revealDistance = 100,
  fontSize = 27,
  className = '',
  textClassName = '',
}: ScrollTypographyProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [measurements, setMeasurements] = useState({
    viewportWidth: 0,
    textWidth: 0,
    letterOffsets: [] as number[],
  })

  const characters = useMemo(() => Array.from(text), [text])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Measure actual rendered glyph positions so proportional fonts and spaces
  // are handled correctly. Re-measure on resize and when the text changes.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return

    const measure = () => {
      const trackRect = track.getBoundingClientRect()
      const children = Array.from(track.children) as HTMLElement[]

      setMeasurements({
        viewportWidth: window.innerWidth,
        textWidth: track.scrollWidth,
        letterOffsets: children.map(
          (element) => element.getBoundingClientRect().left - trackRect.left
        ),
      })
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('resize', measure)

    // Re-measure after web fonts have loaded, if the browser exposes the API.
    document.fonts?.ready.then(measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [text, fontSize, textClassName])

  const viewportWidth = measurements.viewportWidth
  const textWidth = measurements.textWidth
  const startOffset = (viewportWidth * startX) / 100
  const resolvedEndX = endX ?? -100
  const endOffset = (viewportWidth * resolvedEndX) / 100 - textWidth
  const revealX = viewportWidth * Math.min(1, Math.max(0, revealPosition))

  const x = useTransform(scrollYProgress, [0, 1], [startOffset, endOffset])

  return (
    <section
      ref={sectionRef}
      className={`relative w-full ${className}`}
      style={{ height: `${scrollHeight}vh` }}
    >
      <div className="flex h-screen w-full items-center overflow-hidden">
        <motion.div
          ref={trackRef}
          className={`absolute left-0 flex w-max flex-nowrap whitespace-nowrap font-medium font-[Georgia] leading-[0.85] tracking-[-0.06em] will-change-transform ${textClassName}`}
          style={{ x, fontSize: `clamp(5rem, ${fontSize}vw, 35rem)` }}
          aria-label={text}
        >
          {characters.map((character, index) => (
            <ScrollLetter
              key={`${index}-${character}`}
              character={character}
              offset={measurements.letterOffsets[index] ?? 0}
              progress={scrollYProgress}
              startOffset={startOffset}
              endOffset={endOffset}
              revealX={revealX}
              revealDistance={revealDistance}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ScrollTypography
