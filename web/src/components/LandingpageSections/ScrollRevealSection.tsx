import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useRef, useState } from 'react'

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

const landscape = (sky: string, peak: string, forest: string, sun: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1800 1100"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="#d4cbb1"/></linearGradient><linearGradient id="land" x2="0" y2="1"><stop stop-color="${forest}"/><stop offset="1" stop-color="#17251d"/></linearGradient></defs><rect width="1800" height="1100" fill="url(#sky)"/><circle cx="1280" cy="250" r="100" fill="${sun}" opacity=".8"/><path d="M0 690 280 390 470 570 820 250 1120 600 1400 330 1800 670V1100H0Z" fill="${peak}"/><path d="M0 760 310 520 580 710 930 440 1240 720 1510 480 1800 700V1100H0Z" fill="url(#land)"/><path d="M0 900 Q360 760 760 900T1500 870T1800 900V1100H0Z" fill="#1d3025"/></svg>`)}`

type Scene = { label: string; title: string; text: string; image: string }
const scenes: Scene[] = [
  {
    label: '01 / Ankommen',
    title: 'Der erste|Morgen.',
    text: 'Wenn der Tag noch still ist und alles möglich scheint.',
    image: landscape('#82928e', '#657870', '#496455', '#f2d9a8'),
  },
  {
    label: '02 / Draußen sein',
    title: 'Weit weg|vom Alltag.',
    text: 'Gemeinsam losziehen. Ohne Eile, ohne Plan.',
    image: landscape('#9aada9', '#829187', '#5c7666', '#f3d9aa'),
  },
  {
    label: '03 / Zusammen',
    title: 'Hier sind|wir richtig.',
    text: 'Ein Ort, an dem aus vielen Geschichten eine wird.',
    image: landscape('#9a9b88', '#797d6d', '#556a57', '#f2d2a0'),
  },
]

export default function ScrollRevealSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const [position, setPosition] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    setPosition(value * (scenes.length - 1))
  })

  const index = Math.min(scenes.length - 1, Math.floor(position))
  const progress = index === scenes.length - 1 ? 0 : position - index
  const splitLinear = clamp((progress - 0.3) / 0.7, 0, 1)
  const split = splitLinear * splitLinear * (3 - 2 * splitLinear)
  const baseScale = index === 0 ? 1.08 : 1.14
  const zoom = baseScale + 0.25 * Math.min(progress / 0.3, 1) + 0.44 * split
  const active = scenes[index]

  return (
    <section
      ref={sectionRef}
      aria-label="Jugendtreffen Scroll-Reveal"
      className="relative h-[500vh]"
    >
      <div className="sticky top-0 isolate h-screen overflow-hidden">
        <div className="absolute inset-0">
          {scenes.map((scene, sceneIndex) => {
            const isFront = sceneIndex === index
            const isBehind = sceneIndex === index + 1
            const scale = isFront ? zoom : isBehind ? 1.08 + 0.06 * progress : 1
            const x = isFront ? split * 105 : 0

            return (
              <motion.div
                key={scene.label}
                className="absolute inset-0 overflow-hidden"
                style={{ zIndex: scenes.length - sceneIndex }}
                animate={{ opacity: sceneIndex < index ? 0 : 1 }}
                transition={{ duration: 0.12 }}
              >
                <motion.div
                  className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
                  style={{ x: `${-x}%` }}
                >
                  <motion.img
                    src={scene.image}
                    alt=""
                    className="absolute inset-y-0 left-0 h-full w-[200%] object-cover saturate-[.78]"
                    style={{ scale, transformOrigin: 'left center' }}
                  />
                </motion.div>
                <motion.div
                  className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
                  style={{ x: `${x}%` }}
                >
                  <motion.img
                    src={scene.image}
                    alt=""
                    className="absolute inset-y-0 right-0 h-full w-[200%] object-cover saturate-[.78]"
                    style={{ scale, transformOrigin: 'right center' }}
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        <div className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-black/55 via-black/10 to-black/20" />
        <motion.div
          className="pointer-events-none absolute inset-0 z-[6] [mask-image:linear-gradient(90deg,transparent_5%,black_58%,transparent_100%)]"
          style={{ backdropFilter: `blur(${4 + 10 * split}px)`, opacity: 0.2 }}
        />
        <div className="pointer-events-none absolute inset-0 z-[7] opacity-10 [background-image:url('data:image/svg+xml,%3Csvg_viewBox=%220_0_180_180%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22n%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%22.8%22_numOctaves=%223%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />

        <div className="absolute left-[5vw] right-[5vw] top-8 z-10 flex justify-between text-[10px] uppercase tracking-[.18em]">
          <span>Jugendtreffen</span>
          <div className="flex items-center gap-2.5">
            <span>{String(index + 1).padStart(2, '0')}</span>
            <span className="relative h-px w-16 bg-white/30">
              <motion.i
                className="absolute inset-0 origin-left bg-white"
                style={{ scaleX: progress }}
              />
            </span>
            <span>03</span>
          </div>
        </div>

        <div className="pointer-events-none absolute left-[9vw] top-1/2 z-[8] max-w-[440px] -translate-y-[42%] drop-shadow-[0_2px_24px_rgba(0,0,0,.2)]">
          <motion.div
            key={active.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <small className="text-[10px] uppercase tracking-[.2em] text-[#b9c3b4]">
              {active.label}
            </small>
            <h2 className="my-[18px] font-serif text-[clamp(48px,6.6vw,88px)] leading-[.98] tracking-[-.045em]">
              {active.title.split('|').map((line, i) => (
                <span className="block" key={i}>
                  {line}
                </span>
              ))}
            </h2>
            <p className="max-w-[300px] text-[13px] leading-[1.7] text-[#e3e3dc]">
              {active.text}
            </p>
          </motion.div>
        </div>
        <div className="absolute right-[5vw] top-1/2 z-10 hidden -translate-y-1/2 [writing-mode:vertical-rl] text-[9px] uppercase tracking-[.18em] sm:block">
          Scroll · entdecken
        </div>
      </div>
    </section>
  )
}
