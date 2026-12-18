// ============================================================================
// 1. IMPORTS & CONSTANTS
// ============================================================================
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUpRight,
  Target,
  Layers3,
  Code2,
  TrendingUp,
  Palette,
  ShoppingBag,
} from 'lucide-react'

import usePageTitle from '@/hooks/usePageTitle'
import { supabase } from '@/lib/supabase'
import {
  projects as fallbackProjects,
  projectCategories as fallbackCategories,
} from '@/data/projects'
import { WORK_STATS, WORK_PROCESS } from '@/data/site'

import PageShell from '@/components/PageShell'
import BackBar from '@/components/BackBar'
import FilterPills from '@/components/FilterPills'
import ProjectCard from '@/components/ProjectCard'
import Reveal, { stagger } from '@/components/Reveal'

const ALL = 'All'
const FEATURED_PROJECT_SLUG = 'kashyon'

// ============================================================================
// 2. STATIC SECTION DATA & EYEBROW
// ============================================================================
function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.22em] uppercase text-fg-3">
      <span className="h-px w-7 bg-current" />
      {children}
    </div>
  )
}

const CAPABILITIES = [
  {
    number: '01',
    icon: Target,
    title: 'Brand Strategy',
    description:
      'We uncover what makes your business different and translate it into clear positioning, a compelling brand narrative, and a foundation for growth.',
    services: ['Research & Discovery', 'Brand Positioning', 'Creative Direction'],
  },
  {
    number: '02',
    icon: Palette,
    title: 'Visual Identity',
    description:
      'We build distinctive visual systems that make brands recognizable, consistent, and memorable across every customer touchpoint.',
    services: ['Logo & Identity', 'Art Direction', 'Design Systems'],
  },
  {
    number: '03',
    icon: Layers3,
    title: 'UI/UX Design',
    description:
      'We turn complex user journeys into intuitive digital experiences that balance visual quality with effortless usability.',
    services: ['User Research', 'Interface Design', 'Prototyping'],
  },
  {
    number: '04',
    icon: Code2,
    title: 'Web Development',
    description:
      'We engineer responsive, performance-focused digital experiences with thoughtful interactions and reliable technical foundations.',
    services: ['Frontend Engineering', 'Responsive Development', 'Integrations'],
  },
  {
    number: '05',
    icon: ShoppingBag,
    title: 'E-Commerce',
    description:
      'We create online storefronts that make product discovery intuitive, shopping effortless, and customer journeys more rewarding.',
    services: ['Storefront Design', 'Shopping Experience', 'Checkout Optimization'],
  },
  {
    number: '06',
    icon: TrendingUp,
    title: 'Growth & Performance',
    description:
      'We connect design decisions with business outcomes through search visibility, performance improvements, and continuous optimization.',
    services: ['SEO Strategy', 'Conversion Optimization', 'Analytics'],
  },
]

const PHILOSOPHY = [
  {
    number: '01',
    title: 'Clarity over complexity.',
    text: 'The best experiences remove friction. We simplify the complicated and make every interaction feel intentional.',
  },
  {
    number: '02',
    title: 'Design with intention.',
    text: 'Every typeface, interaction, image, and layout decision should have a reason to exist.',
  },
  {
    number: '03',
    title: 'Execution matters.',
    text: 'Beautiful ideas deserve equally thoughtful execution. We care about the details after the design is approved.',
  },
]

// ============================================================================
// 3. DATA NORMALIZER (Supabase Row -> UI Shape)
// ============================================================================
const normalizeProject = (row) => ({
  ...row,
  services: Array.isArray(row.services) ? row.services : [],
})

// ============================================================================
// 4. MAIN COMPONENT, SUPABASE FETCH & FILTERING
// ============================================================================
export default function Work() {
  usePageTitle('Selected Work')

  const [projects, setProjects] = useState(fallbackProjects)
  const [filter, setFilter] = useState(ALL)

  // --- Fetch published projects from Supabase with static fallback ---
  useEffect(() => {
    let active = true

    async function loadProjects() {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })

      if (!active || error || !Array.isArray(data) || data.length === 0) return
      setProjects(data.map(normalizeProject))
    }

    loadProjects()
    return () => {
      active = false
    }
  }, [])

  const categories = useMemo(() => {
    const dynamic = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    )
    return dynamic.length > 0 ? dynamic : fallbackCategories
  }, [projects])

  const visible = useMemo(
    () =>
      filter === ALL
        ? projects
        : projects.filter((project) => project.category === filter),
    [projects, filter]
  )

  const featured =
    projects.find((project) => project.slug === FEATURED_PROJECT_SLUG) ||
    projects[0]

  const showFeatured =
    featured && (filter === ALL || featured.category === filter)

  const archiveProjects = visible.filter(
    (project) => !showFeatured || project.slug !== featured.slug
  )

  // ==========================================================================
  // 5. RENDER
  // ==========================================================================
  return (
    <PageShell className="mx-auto w-full max-w-[1500px] space-y-0 pt-8">
      <div className="px-5 sm:px-10 lg:px-16">
        <BackBar>
          <span className="text-xs font-semibold text-fg-3">
            Start a Conversation
          </span>
        </BackBar>
      </div>

      {/* --- Hero --- */}
      <section className="px-5 pt-12 pb-16 sm:px-10 sm:pt-16 sm:pb-20 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <div className="mb-10 flex items-center justify-between gap-4">
              <Eyebrow>Independent creative studio</Eyebrow>
              <span className="hidden text-[10px] tracking-widest text-fg-3 sm:block">
                STRATEGY / DESIGN / DIGITAL
              </span>
            </div>

            <h1 className="max-w-7xl text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.085em] text-fg">
              Selected
              <br />
              <span className="italic font-normal">work</span>
              <span className="text-brand">.</span>
            </h1>

            <div className="mt-12 grid gap-8 border-t border-line pt-7 md:grid-cols-2 md:items-end">
              <p className="max-w-xl text-base leading-relaxed text-fg-2 sm:text-xl">
                We bring strategy, creativity, and technology together
                to build brands and digital experiences that move
                businesses forward. Explore the ideas, collaborations,
                and details behind our work.
              </p>

              <div className="flex flex-wrap gap-x-10 gap-y-5 md:justify-end">
                <div>
                  <p className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                    {String(projects.length).padStart(2, '0')}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-fg-3">
                    Projects
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                    06
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-fg-3">
                    Disciplines
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                    360°
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-fg-3">
                    Approach
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#featured-work"
              className="mt-9 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-fg-2 transition-colors hover:text-brand"
            >
              Explore selected work
              <ArrowDown size={15} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* --- Featured project --- */}
      {showFeatured && (
        <section
          id="featured-work"
          className="border-y border-line bg-surface px-5 py-12 sm:px-10 sm:py-16 lg:px-16"
        >
          <div className="mx-auto max-w-[1500px]">
            <Reveal>
              <div className="mb-7 flex items-end justify-between gap-4">
                <div>
                  <Eyebrow>Project spotlight</Eyebrow>
                  <h2 className="mt-5 text-4xl font-semibold tracking-[-0.07em] text-fg sm:text-6xl">
                    In focus<span className="text-brand">.</span>
                  </h2>
                </div>

                <span className="hidden text-[10px] uppercase tracking-widest text-fg-3 sm:block">
                  01 / Featured case study
                </span>
              </div>

              <Link
                to={`/work/${featured.slug}`}
                className="group grid overflow-hidden border border-line md:grid-cols-[1.35fr_0.65fr]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-page md:aspect-auto md:min-h-[440px]">
                  <img
                    src={featured.banner1 || featured.image}
                    alt={featured.title}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.035]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between sm:bottom-8 sm:left-8 sm:right-8">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/80">
                      {featured.category} / {featured.year}
                    </span>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight size={21} />
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-9 lg:p-12">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-fg-3">
                      Selected collaboration
                    </span>

                    <h3 className="mt-5 text-4xl font-semibold leading-[0.95] tracking-[-0.07em] text-fg sm:text-5xl lg:text-6xl">
                      {featured.title}
                      <span className="text-brand">.</span>
                    </h3>

                    <p className="mt-6 text-sm leading-7 text-fg-2">
                      {featured.summary}
                    </p>
                  </div>

                  <div className="mt-9 border-t border-line pt-6">
                    <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-fg-3">
                      What we delivered
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {(featured.services || []).map((service) => (
                        <span
                          key={service}
                          className="border border-line px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-fg-2"
                        >
                          {service}
                        </span>
                      ))}
                    </div>

                    <p className="mt-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-fg transition-colors group-hover:text-brand">
                      Explore case study <ArrowUpRight size={16} />
                    </p>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* --- Project archive --- */}
      <section className="px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <Eyebrow>The project archive</Eyebrow>
                <h2 className="mt-6 text-5xl font-semibold tracking-[-0.07em] text-fg sm:text-7xl">
                  More to <span className="italic font-normal">explore.</span>
                </h2>
              </div>

              <p className="max-w-xs text-sm leading-7 text-fg-2">
                Different challenges. Different ambitions.
                One thoughtful approach to every project.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-5 border-y border-line py-5">
              <FilterPills
                label="Filter projects by category"
                options={[ALL, ...categories]}
                value={filter}
                onChange={setFilter}
              />

              <span className="text-[10px] uppercase tracking-widest text-fg-3">
                {String(visible.length).padStart(2, '0')} projects
              </span>
            </div>
          </Reveal>

          <div
            key={filter}
            className="mt-9 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-y-16"
          >
            {archiveProjects.map((project, index) => (
              <Reveal
                key={project.slug}
                delay={stagger(index % 2)}
                className="h-full"
              >
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          {archiveProjects.length === 0 && (
            <p className="py-16 text-center text-sm text-fg-3">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>

      {/* --- Capabilities --- */}
      <section className="bg-[#111111] px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <Eyebrow>What we bring to the table</Eyebrow>
            <div className="mt-6 grid gap-8 md:grid-cols-2 md:items-end">
              <h2 className="text-5xl font-semibold leading-[0.95] tracking-[-0.07em] sm:text-7xl">
                Built around
                <br />
                <span className="font-normal italic">your ambition.</span>
              </h2>
              <p className="max-w-md text-sm leading-7 text-white/60 md:justify-self-end">
                A connected set of creative and technical disciplines,
                brought together to solve the right problems.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid border-t border-white/15 md:grid-cols-2">
            {CAPABILITIES.map((item, index) => {
              const Icon = item.icon

              return (
                <Reveal key={item.number} delay={stagger(index % 2)}>
                  <div className="border-b border-white/15 py-8 md:pr-10 lg:py-10">
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] tracking-widest text-white/40">
                        {item.number}
                      </span>
                      <Icon size={21} strokeWidth={1.3} className="text-brand" />
                    </div>

                    <h3 className="mt-7 text-3xl font-semibold tracking-[-0.06em] sm:text-4xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 max-w-lg text-sm leading-7 text-white/60">
                      {item.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.services.map((service) => (
                        <span
                          key={service}
                          className="border border-white/20 px-3 py-2 text-[9px] uppercase tracking-wider text-white/70"
                        >
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* --- Process --- */}
      <section className="px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <Eyebrow>A considered process</Eyebrow>
            <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-end">
              <h2 className="text-5xl font-semibold tracking-[-0.07em] text-fg sm:text-7xl">
                From thinking
                <br />
                <span className="font-normal italic">to making.</span>
              </h2>
              <p className="max-w-md text-sm leading-7 text-fg-2 md:justify-self-end">
                Good work is never accidental. Every project follows
                a clear process that keeps the thinking sharp and the
                execution purposeful.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 border-t border-line">
            {WORK_PROCESS.map((step, index) => (
              <Reveal key={step.number || index} delay={stagger(index % 2)}>
                <div className="grid gap-4 border-b border-line py-7 md:grid-cols-[100px_1fr_1.2fr] md:items-center">
                  <span className="text-xs text-fg-3">
                    {step.number || String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-2xl font-semibold tracking-[-0.05em] text-fg sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="max-w-lg text-sm leading-7 text-fg-2">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- Results --- */}
      <section className="border-y border-line bg-surface px-5 py-12 sm:px-10 sm:py-16 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Work that moves things forward</Eyebrow>
                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.07em] text-fg sm:text-6xl">
                  The bigger <span className="italic font-normal">picture.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-fg-2">
                Thoughtful creative work is measured by the difference
                it makes, not just how it looks.
              </p>
            </div>

            <div className="grid grid-cols-2 border-t border-line md:grid-cols-4">
              {WORK_STATS.map((stat, index) => (
                <div
                  key={stat.label || index}
                  className="border-b border-r border-line py-7 pr-4 md:py-9"
                >
                  <p className="text-4xl font-semibold tracking-[-0.06em] text-fg sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-[10px] uppercase tracking-wider text-fg-3">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- Philosophy --- */}
      <section className="px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <Eyebrow>What guides the work</Eyebrow>
            <h2 className="mt-6 max-w-4xl text-5xl font-semibold tracking-[-0.07em] text-fg sm:text-7xl">
              Good work has
              <br />
              <span className="font-normal italic">a point of view.</span>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-3">
            {PHILOSOPHY.map((item, index) => (
              <Reveal key={item.number} delay={stagger(index)}>
                <div>
                  <span className="text-[10px] tracking-widest text-fg-3">
                    {item.number}
                  </span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-[-0.05em] text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-fg-2">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="bg-[#111111] px-5 py-20 text-white sm:px-10 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-[1500px]">
          <Reveal>
            <Eyebrow>Have something in mind?</Eyebrow>

            <div className="mt-7 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <h2 className="max-w-4xl text-6xl font-semibold leading-[0.9] tracking-[-0.08em] sm:text-8xl">
                Let's make
                <br />
                <span className="font-normal italic">it matter.</span>
                <span className="text-brand">.</span>
              </h2>

              <Link
                to="/contact"
                className="inline-flex w-fit items-center gap-4 border border-white/30 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-brand hover:text-brand"
              >
                Start a project
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  )
}