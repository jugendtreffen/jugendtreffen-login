import ScrollTypography from '@/components/ui/scroll-typography'

type BackgroundHeroProps={
  image: string
}

export function HeroSection({image}: BackgroundHeroProps) {
  return (
    <section className="relative h-[500vh] isolate">
      <div className="fixed top-0 h-screen w-screen overflow-hidden blur-[2px] lg:scale-105">
        <img
          className="absolute -z-30 h-full w-full inset-0 object-cover object-center md:object-[70%_center] lg:object-center blur-xs"
          src={image}
          alt={""}
        />

        <div className="relative -z-20 h-full">
          <ScrollTypography
            className="text-secondary"
            text="2027  JUGENDTREFFEN"
            scrollHeight={500}
            startX={12}
            endX={0}
            revealPosition={0.8}
            revealDistance={100}
            fontSize={30}
          />
        </div>
      </div>

      <div className="absolute h-screen inset-0 z-10 overflow-hidden pointer-events-none text-primary-foreground">
        <div className="absolute left-[5%] top-[3%] flex flex-col gap-3">
          <div className="flex items-center gap-[0.08em] whitespace-nowrap text-[clamp(6rem,24vw,21rem)] font-normal leading-[0.75] tracking-[-0.075em]">
            <span>{13}</span>
            <span className="ml-1 mt-16 inline-block text-[0.4em] leading-[0.8] tracking-[-0.08em] [writing-mode:vertical-rl] text-secondary-foreground">
              Juli
            </span>
          </div>
        </div>

        <div className="absolute bottom-[3%] right-[5%] flex flex-col gap-3">
          <div className="flex items-center gap-[0.08em] whitespace-nowrap text-[clamp(6rem,24vw,21rem)] font-normal leading-[0.75] tracking-[-0.075em]">
            <span>18.</span>
            <span className="ml-[0.12em] inline-block text-[0.4em] leading-[0.8] tracking-[-0.08em] [writing-mode:vertical-rl] text-secondary-foreground">
              Juli
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
