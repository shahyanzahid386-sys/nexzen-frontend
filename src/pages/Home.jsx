// ============================================================================
// 1. IMPORTS
// ============================================================================
import { Link } from 'react-router-dom'
import { useInquiry } from '@/context/InquiryContext'
import usePageTitle from '@/hooks/usePageTitle'
import { projects } from '@/data/projects'
import { articles } from '@/data/articles'
import { HOME_SERVICES } from '@/data/services'
import {
  HOME_STATS,
  WORK_PROCESS,
  AGENCY_COMPARISON,
} from '@/data/site'

import PageShell from '@/components/PageShell'
import Reveal, { stagger } from '@/components/Reveal'
import Button from '@/components/Button'
import ProjectCard from '@/components/ProjectCard'
import ArticleCard from '@/components/ArticleCard'

// ============================================================================
// 2. LOCAL UI HELPERS
// ============================================================================
function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className="w-4 h-4"
    >
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  )
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-fg-3">
      <span className="h-px w-7 bg-current" />
      {children}
    </div>
  )
}

// ============================================================================
// 3. HOME PAGE COMPONENT
// ============================================================================
export default function Home() {
  usePageTitle()
  const { openInquiry } = useInquiry()

  return (
    <PageShell className="max-w-none overflow-hidden pb-0">

      {/* --- 01 Hero --- */}
      <section className="px-5 sm:px-10 lg:px-16 pt-16 lg:pt-28 pb-20 lg:pb-32">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <div className="flex justify-between items-center mb-14 lg:mb-24">
              <Eyebrow>Independent creative studio</Eyebrow>
              <span className="text-[10px] tracking-widest text-fg-3">
                STRATEGY / DESIGN / DIGITAL
              </span>
            </div>
          </Reveal>

          <Reveal y={25}>
            <h1 className="text-[clamp(3.5rem,10vw,10rem)] font-semibold leading-[0.88] tracking-[-0.085em] text-fg">
              We create
              <br />
              <span className="italic font-normal">meaningful</span>
              <br />
              digital impact.
            </h1>
          </Reveal>

          <div className="grid lg:grid-cols-2 gap-12 mt-16 lg:mt-24 items-end">
            <Reveal delay={0.12}>
              <p className="max-w-lg text-lg sm:text-xl leading-relaxed text-fg-2">
                We bring strategy, creativity and technology together
                to build brands and digital experiences that move
                businesses forward.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="flex flex-col sm:flex-row lg:justify-end gap-5">
                <Button onClick={() => openInquiry()}>
                  Start a project <Arrow />
                </Button>
                <Button to="/work" variant="secondary">
                  Explore our work
                </Button>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="mt-20 border-t border-line pt-5 flex justify-between text-[10px] tracking-widest text-fg-3 uppercase">
              <span>Independent by nature</span>
              <span>Built with intention</span>
              <span>Scroll to explore ↓</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- 02 Intro / Stats (theme-aware) --- */}
      <section className="bg-surface border-y border-line px-5 sm:px-10 lg:px-16 py-20 lg:py-28">
        <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-16">
          <Reveal>
            <Eyebrow>A different perspective</Eyebrow>
            <h2 className="mt-8 text-4xl sm:text-6xl leading-[1.05] tracking-[-0.06em] font-semibold text-fg">
              Good work starts with
              <span className="italic font-normal"> good thinking.</span>
            </h2>
          </Reveal>

          <div className="flex flex-col justify-end">
            <Reveal>
              <p className="text-fg-2 leading-8 text-base sm:text-lg max-w-xl">
                Every project begins with understanding. We look beyond
                appearances to discover what makes a brand different,
                then turn that difference into something people remember.
              </p>
            </Reveal>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-7 mt-14 pt-8 border-t border-line">
              {HOME_STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={stagger(i)}>
                  <div>
                    <p className="text-3xl sm:text-4xl font-semibold tracking-tight text-fg">
                      {stat.value}
                    </p>
                    <p className="text-[10px] uppercase tracking-wider text-fg-3 mt-2">
                      {stat.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* --- 03 Selected Work --- */}
      <section className="px-5 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="max-w-[1500px] mx-auto">
          <Reveal>
            <div className="flex justify-between items-end gap-5 mb-14">
              <div>
                <Eyebrow>Selected projects</Eyebrow>
                <h2 className="mt-6 text-5xl sm:text-7xl font-semibold tracking-[-0.07em] text-fg">
                  Selected <span className="italic font-normal">work.</span>
                </h2>
              </div>
              <Link
                to="/work"
                className="hidden sm:flex items-center gap-3 text-sm border-b border-current pb-2 text-fg hover:text-brand transition-colors"
              >
                View all projects <Arrow />
              </Link>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-x-8 gap-y-16">
            {projects.slice(0, 6).map((project, i) => (
              <Reveal key={project.slug} delay={stagger(i % 2)}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 04 Services (dark contrast band) --- */}
      <section className="bg-[#111111] text-white px-5 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="max-w-[1500px] mx-auto">
          <Reveal>
            <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-white/50">
              <span className="h-px w-7 bg-current" />
              What we do
            </div>
            <div className="grid lg:grid-cols-2 gap-12 mt-8 mb-20">
              <h2 className="text-5xl sm:text-7xl tracking-[-0.07em] leading-[0.98] font-semibold">
                Ideas into
                <br />
                <span className="italic font-normal text-white/50">
                  experiences.
                </span>
              </h2>
              <p className="max-w-md text-white/55 leading-8 lg:mt-auto">
                From the first idea to the final interaction,
                we create thoughtful solutions that help brands
                stand apart.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-white/20">
            {HOME_SERVICES.map((service, i) => (
              <Reveal key={service.title} delay={stagger(i)}>
                <div className="group grid grid-cols-[50px_1fr_auto] sm:grid-cols-[80px_1fr_auto] gap-4 items-center py-8 border-b border-white/15 hover:px-4 transition-all duration-300">
                  <span className="text-xs text-white/35">
                    0{i + 1}
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-medium tracking-tight group-hover:italic transition-all">
                    {service.title}
                  </h3>
                  <span className="text-white/40 group-hover:text-white transition-colors">
                    ↗
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 05 Our Process (theme-aware) --- */}
      <section className="bg-surface border-b border-line px-5 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="max-w-[1500px] mx-auto">
          <Reveal>
            <div className="grid lg:grid-cols-2 gap-12 mb-16 lg:mb-24">
              <div>
                <Eyebrow>How we work</Eyebrow>
                <h2 className="mt-8 text-5xl sm:text-7xl font-semibold tracking-[-0.07em] leading-[0.98] text-fg">
                  A process
                  <br />
                  with <span className="italic font-normal">purpose.</span>
                </h2>
              </div>

              <p className="max-w-md text-base sm:text-lg leading-8 text-fg-2 lg:mt-auto">
                Great outcomes don't happen by accident.
                Every stage has a reason, every decision has
                intention, and every detail moves the work forward.
              </p>
            </div>
          </Reveal>

          <div className="border-t border-line">
            {WORK_PROCESS.map((step, i) => (
              <Reveal key={step.n} delay={stagger(i)}>
                <div className="group grid grid-cols-[48px_1fr] sm:grid-cols-[90px_1fr_1fr_auto] gap-5 sm:gap-8 items-start sm:items-center py-8 lg:py-10 border-b border-line">
                  <span className="text-xs text-fg-3 pt-2 sm:pt-0">
                    {step.n}
                  </span>

                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.04em] text-fg group-hover:italic transition-all">
                    {step.title}
                  </h3>

                  <p className="col-start-2 sm:col-start-auto max-w-md text-sm leading-7 text-fg-2">
                    {step.text}
                  </p>

                  <span className="hidden sm:block text-fg-3 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                    ↗
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 06 Approach (theme-aware) --- */}
      <section className="bg-page border-b border-line px-5 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="max-w-[1500px] mx-auto grid lg:grid-cols-2 gap-16">
          <Reveal>
            <Eyebrow>Our philosophy</Eyebrow>
            <h2 className="mt-8 text-5xl sm:text-7xl font-semibold tracking-[-0.07em] leading-[0.98] text-fg">
              Make it
              <br />
              <span className="italic font-normal">matter.</span>
            </h2>
          </Reveal>

          <div className="space-y-10 lg:pt-16">
            {[
              ['01', 'Understand', 'We listen, research and find the opportunity behind every challenge.'],
              ['02', 'Imagine', 'We explore ideas and build a clear creative direction.'],
              ['03', 'Create', 'We design and develop with precision and purpose.'],
              ['04', 'Evolve', 'We launch, learn and keep making things better.'],
            ].map(([number, title, description], i) => (
              <Reveal key={number} delay={stagger(i)}>
                <div className="grid grid-cols-[45px_1fr] gap-5 border-b border-line pb-8">
                  <span className="text-xs text-fg-3">{number}</span>
                  <div>
                    <h3 className="text-2xl font-semibold text-fg">{title}</h3>
                    <p className="mt-3 text-sm sm:text-base leading-7 text-fg-2 max-w-lg">
                      {description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 07 Why Nexzen (dark contrast band) --- */}
      <section className="bg-[#111111] text-white px-5 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="max-w-[1500px] mx-auto">
          <Reveal>
            <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-white/50">
              <span className="h-px w-7 bg-current" />
              Why Nexzen
            </div>

            <div className="grid lg:grid-cols-2 gap-12 mt-8 mb-16 lg:mb-24">
              <h2 className="text-5xl sm:text-7xl font-semibold tracking-[-0.07em] leading-[0.98] text-white">
                Not just another
                <br />
                <span className="italic font-normal">agency.</span>
              </h2>

              <p className="max-w-lg text-base sm:text-lg leading-8 text-white/65 lg:mt-auto">
                The right creative partner sees the bigger picture.
                We connect strategy, design and technology so the
                experience works as beautifully as it looks.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 border-t border-white/20">
            {/* Typical Agency */}
            <div className="py-10 md:pr-12 md:border-r border-white/20">
              <Reveal>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/45 mb-7">
                  {AGENCY_COMPARISON.typical.eyebrow}
                </p>

                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.05em] leading-tight text-white max-w-md">
                  {AGENCY_COMPARISON.typical.title}
                </h3>
              </Reveal>

              <div className="mt-10 space-y-6">
                {AGENCY_COMPARISON.typical.points.map((point, i) => (
                  <Reveal key={point} delay={stagger(i)}>
                    <div className="flex gap-4 border-b border-white/15 pb-5">
                      <span className="text-xs text-white/40">
                        0{i + 1}
                      </span>
                      <p className="text-sm leading-7 text-white/65">
                        {point}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Nexzen Digital */}
            <div className="py-10 md:pl-12">
              <Reveal>
                <p className="text-[10px] uppercase tracking-[0.2em] text-white/45 mb-7">
                  {AGENCY_COMPARISON.nexzen.eyebrow}
                </p>

                <h3 className="text-3xl sm:text-4xl font-semibold tracking-[-0.05em] leading-tight text-white max-w-md">
                  {AGENCY_COMPARISON.nexzen.title}
                </h3>
              </Reveal>

              <div className="mt-10 space-y-6">
                {AGENCY_COMPARISON.nexzen.points.map((point, i) => (
                  <Reveal key={point} delay={stagger(i)}>
                    <div className="flex gap-4 border-b border-white/15 pb-5">
                      <span className="text-xs text-white/40">
                        0{i + 1}
                      </span>
                      <p className="text-sm leading-7 text-white">
                        {point}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- 08 Journal (theme-aware) --- */}
      <section className="bg-surface border-y border-line px-5 sm:px-10 lg:px-16 py-24 lg:py-32">
        <div className="max-w-[1500px] mx-auto">
          <Reveal>
            <Eyebrow>Thoughts and perspectives</Eyebrow>
            <h2 className="mt-7 mb-14 text-5xl sm:text-7xl font-semibold tracking-[-0.07em] text-fg">
              The <span className="italic font-normal">journal.</span>
            </h2>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {articles.slice(0, 3).map((article, i) => (
              <Reveal key={article.slug} delay={stagger(i)}>
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- 09 Final CTA --- */}
      <section className="px-5 sm:px-10 lg:px-16 py-28 lg:py-40">
        <div className="max-w-[1500px] mx-auto">
          <Reveal>
            <Eyebrow>Have something in mind?</Eyebrow>
            <h2 className="mt-10 text-6xl sm:text-8xl lg:text-[9rem] leading-[0.9] tracking-[-0.085em] font-semibold text-fg">
              Let's make
              <br />
              <span className="italic font-normal">it happen.</span>
            </h2>

            <div className="mt-16 flex flex-wrap items-center justify-between gap-8 border-t border-line pt-8">
              <p className="max-w-md text-fg-2 leading-7">
                Have an ambitious idea? Let's turn it into something
                meaningful.
              </p>
              <Button onClick={() => openInquiry()}>
                Start a conversation <Arrow />
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

    </PageShell>
  )
}