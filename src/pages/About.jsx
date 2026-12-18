
import usePageTitle from '@/hooks/usePageTitle'
import {
  ABOUT_STATS,
  MANIFESTO,
  AGENCY_COMPARISON,
  PODS,
} from '@/data/site'

import PageShell from '@/components/PageShell'
import BackBar from '@/components/BackBar'
import Reveal, { stagger } from '@/components/Reveal'

const INNER_CONTAINER = 'mx-auto w-full max-w-[1500px]'

const FULL_WIDTH_SECTION =
  'relative left-1/2 w-screen -translate-x-1/2 bg-[#111111] px-5 text-white sm:px-10 lg:px-16'

function SectionLabel({ children }) {
  return (
    <span className="text-xs font-bold tracking-[0.25em] text-aqua uppercase">
      {children}
    </span>
  )
}

function ComparisonCard({ data, highlight = false, number }) {
  return (
    <div
      className={`flex h-full flex-col border p-7 sm:p-9 ${highlight ? 'border-aqua/50 bg-white/[0.03]' : 'border-white/15'
        }`}
    >
      <div className="flex items-center justify-between gap-4">
        <span
          className={`text-xs font-bold tracking-[0.2em] uppercase ${highlight ? 'text-aqua' : 'text-white/45'
            }`}
        >
          {data.eyebrow}
        </span>

        <span className="text-xs text-white/35">{number}</span>
      </div>

      <h3 className="mt-8 text-2xl font-semibold tracking-tight sm:text-3xl">
        {data.title}
      </h3>

      <div className="mt-8 space-y-4">
        {data.points.map((point, index) => (
          <div
            key={point}
            className="flex items-start gap-4 border-t border-white/10 pt-4"
          >
            <span
              className={`mt-0.5 text-xs ${highlight ? 'text-aqua' : 'text-white/35'
                }`}
            >
              {highlight ? '↗' : '—'}
            </span>

            <p className="text-sm leading-relaxed text-white/65">
              {point}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function About() {
  usePageTitle('About')

  return (
    <PageShell className="mx-auto w-full max-w-[1500px] space-y-0 pt-8">

      {/* TOP BAR */}
      <div className="px-5 sm:px-10 lg:px-16">
        <BackBar>
          <span className="text-xs font-semibold text-fg-3">
            Start a Conversation
          </span>
        </BackBar>
      </div>
      {/* 01 — HERO */}
      <section className="px-5 pb-24 pt-16 sm:px-10 sm:pb-32 sm:pt-24 lg:px-16">
        <Reveal>
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-aqua" />
            <span className="text-xs font-bold tracking-[0.25em] text-aqua uppercase">
              The Studio
            </span>
          </div>

          <h1 className="max-w-7xl text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.085em] text-fg">
            Clarity over
            <br />
            <span className="font-normal italic">noise.</span>
            <br />
            Craft with purpose<span className="text-brand">.</span>
          </h1>

          <div className="mt-12 grid gap-8 md:grid-cols-2 md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-fg-2 sm:text-xl">
              We are a multidisciplinary team of designers, strategists and
              builders helping ambitious brands create meaningful digital
              experiences and move their businesses forward.
            </p>

            <div className="flex flex-col gap-5 md:items-end">
              <p className="max-w-md text-sm leading-relaxed text-fg-3 md:text-right">
                Independent thinking. Intentional design.
                Digital experiences built around real business goals.
              </p>

              <a
                href="#our-story"
                className="group inline-flex items-center gap-4 text-sm font-bold text-fg"
              >
                Discover our story
                <span className="transition-transform group-hover:translate-y-1">
                  ↓
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 02 — OUR STORY */}
      <section
        id="our-story"
        className={`${FULL_WIDTH_SECTION} border-y border-white/10 py-20 sm:py-28`}
      >
        <div className={`${INNER_CONTAINER} grid gap-12 lg:grid-cols-2 lg:gap-20`}>
          <Reveal>
            <SectionLabel>01 / Who We Are</SectionLabel>

            <h2 className="mt-8 text-4xl font-semibold leading-[1.05] tracking-[-0.06em] sm:text-6xl">
              Built on ideas.
              <br />
              <span className="font-normal italic text-white/50">
                Driven by impact.
              </span>
            </h2>
          </Reveal>

          <Reveal>
            <div className="space-y-6 pt-2 lg:pt-16">
              <p className="text-lg leading-relaxed text-white/75">
                Nexzen Digital brings strategy, creativity and technology
                together to help businesses build a stronger digital presence.
              </p>

              <p className="leading-relaxed text-white/55">
                We believe great digital work begins with asking the right
                questions. Understanding the audience, identifying the
                opportunity and finding a direction that makes sense for
                the business.
              </p>

              <p className="leading-relaxed text-white/55">
                From the first conversation to the final execution, our
                approach is focused on thoughtful decisions, purposeful
                creativity and work that delivers lasting value.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 — STATS */}
      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <Reveal>
          <SectionLabel>02 / At A Glance</SectionLabel>

          <h2 className="mt-6 max-w-4xl text-4xl font-semibold tracking-[-0.065em] text-fg sm:text-6xl">
            The numbers behind
            <span className="font-normal italic"> our approach.</span>
          </h2>
        </Reveal>

        <div className="mt-12 border-y border-line">
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_STATS.map((stat, index) => (
              <Reveal key={stat.label || stat.title || index} delay={stagger(index % 4)}>
                <div className="border-b border-line py-8 sm:border-r sm:px-6 lg:border-b-0 lg:py-10">
                  <div className="text-4xl font-semibold tracking-[-0.06em] text-fg sm:text-5xl">
                    {stat.value}
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-fg">
                    {stat.label || stat.title}
                  </h3>

                  {stat.text && (
                    <p className="mt-2 text-xs leading-relaxed text-fg-2">
                      {stat.text}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — MANIFESTO */}
      <section
        className={`${FULL_WIDTH_SECTION} border-y border-white/10 py-24 sm:py-32`}
      >
        <div className={`${INNER_CONTAINER} text-center`}>
          <Reveal>
            <SectionLabel>03 / Our Manifesto</SectionLabel>

            <p className="mx-auto mt-10 max-w-5xl text-3xl font-semibold leading-[1.2] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
              {MANIFESTO}
            </p>

            <div className="mx-auto mt-10 h-px w-16 bg-aqua" />

            <p className="mt-6 text-xs font-bold tracking-[0.25em] text-white/40 uppercase">
              Nexzen Digital / Studio Principles
            </p>
          </Reveal>
        </div>
      </section>

      {/* 05 — OUR DIFFERENCE */}
      <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <Reveal>
          <SectionLabel>04 / The Difference</SectionLabel>

          <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.065em] text-fg sm:text-6xl">
              A different way
              <br />
              <span className="font-normal italic">to work.</span>
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-fg-2 md:justify-self-end">
              We believe the best results come from combining clear thinking,
              creative ambition and purposeful execution.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <ComparisonCard
              data={AGENCY_COMPARISON.typical}
              number="01"
            />
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <ComparisonCard
              data={AGENCY_COMPARISON.nexzen}
              highlight
              number="02"
            />
          </Reveal>
        </div>
      </section>

      {/* 06 — OUR PRINCIPLES */}
      <section
        className={`${FULL_WIDTH_SECTION} border-y border-white/10 py-24 sm:py-32`}
      >
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>05 / What Guides Us</SectionLabel>

            <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight tracking-[-0.065em] sm:text-6xl">
              Principles behind
              <span className="font-normal italic text-white/50">
                {' '}every decision.
              </span>
            </h2>
          </Reveal>

          <div className="mt-16 grid gap-0 md:grid-cols-3">
            {[
              {
                number: '01',
                title: 'Clarity',
                text: 'We simplify complexity and focus on what truly matters to your business.',
              },
              {
                number: '02',
                title: 'Craft',
                text: 'We care about the details, the experience and the quality of every deliverable.',
              },
              {
                number: '03',
                title: 'Purpose',
                text: 'Every decision should have a reason and contribute to a meaningful outcome.',
              },
            ].map((item, index) => (
              <Reveal key={item.number} delay={stagger(index)}>
                <div className="border-t border-white/20 py-8 md:mr-8">
                  <span className="text-sm font-bold text-aqua">
                    {item.number}
                  </span>

                  <h3 className="mt-8 text-2xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 — TEAM STRUCTURE */}
      <section className="px-5 py-24 sm:px-10 sm:py-32 lg:px-16">
        <Reveal>
          <SectionLabel>06 / How We Work</SectionLabel>

          <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-end">
            <h2 className="text-4xl font-semibold leading-tight tracking-[-0.065em] text-fg sm:text-6xl">
              Different minds.
              <br />
              <span className="font-normal italic">One direction.</span>
            </h2>

            <p className="max-w-md text-sm leading-relaxed text-fg-2 md:justify-self-end">
              Our collaborative structure brings different disciplines
              together, giving every project the right combination of
              creative and technical thinking.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PODS.map((pod, index) => (
            <Reveal key={pod.label} delay={stagger(index % 3)} className="h-full">
              <div className="flex h-full flex-col border border-line p-7 transition-colors hover:border-brand sm:p-9">
                <span className={`text-xs font-bold tracking-widest ${pod.color}`}>
                  {pod.label}
                </span>

                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-fg">
                  {pod.title}
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-fg-2">
                  {pod.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 08 — FINAL CTA */}
      <section className={`${FULL_WIDTH_SECTION} mb-10 py-20 sm:py-28`}>
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>07 / Work With Us</SectionLabel>

            <h2 className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
              Let's make
              <br />
              <span className="font-normal italic text-white/50">
                something matter.
              </span>
            </h2>

            <div className="mt-12 flex flex-col justify-between gap-8 border-t border-white/20 pt-8 sm:flex-row sm:items-end">
              <p className="max-w-md text-sm leading-relaxed text-white/55">
                Have an idea, a challenge or a business ready for its next
                chapter? Let's start a conversation.
              </p>

              <a
                href="/contact"
                className="group inline-flex items-center gap-4 border-b border-white/40 pb-2 text-sm font-semibold text-white transition-colors hover:border-aqua hover:text-aqua"
              >
                Start a conversation
                <span className="transition-transform group-hover:translate-x-1">
                  ↗
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

    </PageShell>
  )
}
