// ============================================================================
// 1. IMPORTS & SECTION CONFIG
// ============================================================================
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, ArrowRight } from 'lucide-react'
import usePageTitle from '@/hooks/usePageTitle'
import { supabase } from '@/lib/supabase'
import {
  projects as fallbackProjects,
  getProject as getFallbackProject,
  getNextProject as getFallbackNextProject,
} from '@/data/projects'
import PageShell from '@/components/PageShell'
import Img from '@/components/Img'
import Button from '@/components/Button'
import Reveal, { stagger } from '@/components/Reveal'
import NotFound from './NotFound'

const SECTIONS = [
  {
    key: 'overview',
    number: '01',
    label: 'Project Overview',
    description: 'The vision behind the project.',
  },
  {
    key: 'challenge',
    number: '02',
    label: 'The Challenge',
    description: 'What we set out to solve.',
  },
  {
    key: 'direction',
    number: '03',
    label: 'The Direction',
    description: 'Our creative approach.',
  },
  {
    key: 'outcome',
    number: '04',
    label: 'The Outcome',
    description: 'The impact of our work.',
  },
]

// ============================================================================
// 2. DATA NORMALIZER (Supabase Row -> UI Shape)
// ============================================================================
const normalizeProject = (row) =>
  row
    ? {
      ...row,
      services: Array.isArray(row.services) ? row.services : [],
    }
    : null

// ============================================================================
// 3. MAIN COMPONENT & SUPABASE FETCH
// ============================================================================
export default function ProjectDetail() {
  const { slug } = useParams()

  const fallbackCurrent = normalizeProject(getFallbackProject(slug))
  const fallbackNext = normalizeProject(getFallbackNextProject(slug))

  const [project, setProject] = useState(fallbackCurrent)
  const [next, setNext] = useState(fallbackNext)
  const [loading, setLoading] = useState(!fallbackCurrent)

  usePageTitle(project?.title)

  // --- Fetch project + next published project from Supabase ---
  useEffect(() => {
    let active = true

    async function loadDetail() {
      setLoading(!fallbackCurrent)

      const { data: currentRow, error } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .eq('published', true)
        .maybeSingle()

      if (!active) return

      if (!error && currentRow) {
        const normalizedCurrent = normalizeProject(currentRow)
        setProject(normalizedCurrent)

        const { data: allRows } = await supabase
          .from('projects')
          .select('id, slug, title, published')
          .eq('published', true)
          .order('created_at', { ascending: false })

        if (active && Array.isArray(allRows) && allRows.length > 1) {
          const idx = allRows.findIndex((item) => item.slug === slug)
          const nextRow =
            idx >= 0 ? allRows[(idx + 1) % allRows.length] : allRows[0]
          setNext(nextRow?.slug !== slug ? nextRow : null)
        }
      } else {
        setProject(fallbackCurrent)
        setNext(fallbackNext)
      }

      setLoading(false)
    }

    loadDetail()
    return () => {
      active = false
    }
  }, [slug])

  if (loading && !project) {
    return (
      <PageShell className="max-w-[1500px] px-5 py-24 text-sm text-fg-3 sm:px-10 lg:px-16">
        Loading case study...
      </PageShell>
    )
  }

  if (!project) return <NotFound kind="project" />

  const services = Array.isArray(project.services) ? project.services : []

  // ==========================================================================
  // 4. RENDER
  // ==========================================================================
  return (
    <PageShell className="max-w-[1500px] space-y-0 pt-8">
      {/* --- Top navigation --- */}
      <section className="px-5 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between gap-4 border-b border-line pb-6">
          <Link
            to="/work"
            className="group inline-flex items-center gap-2 text-xs font-bold text-fg-2 transition-colors hover:text-fg"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Work
          </Link>

          <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-fg-3">
            <span>Case Study</span>
            <span className="h-1 w-1 rounded-full bg-brand" />
            <span>{project.year}</span>
          </div>
        </div>
      </section>

      {/* --- Project intro --- */}
      <section className="px-5 pb-12 pt-16 sm:px-10 sm:pb-16 sm:pt-24 lg:px-16 lg:pt-28">
        <Reveal className="max-w-5xl">
          <div className="mb-7 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-line px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
              {project.category}
            </span>
            <span className="text-xs text-fg-3">
              Selected Work / {project.year}
            </span>
          </div>

          <h1 className="max-w-7xl text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.085em] text-fg">
            {project.title}
            <span className="text-brand">.</span>
          </h1>

          <div className="mt-9 flex flex-col justify-between gap-7 border-t border-line pt-7 md:flex-row md:items-end">
            <p className="max-w-2xl text-base leading-relaxed text-fg-2 sm:text-lg">
              {project.summary}
            </p>

            <a
              href="#project-overview"
              className="group inline-flex shrink-0 items-center gap-3 text-xs font-bold uppercase tracking-widest text-fg-2 transition-colors hover:text-brand"
            >
              Explore Project
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-black">
                <ArrowRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* --- Main project image --- */}
      <section className="px-3 sm:px-6 lg:px-10">
        <Reveal className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[var(--bg-secondary)] sm:aspect-[16/8.5] sm:rounded-3xl">
          <Img
            src={project.image}
            alt={project.title}
            loading="eager"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white sm:bottom-8 sm:left-8 sm:right-8">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
              Featured Project
            </span>
            <span className="text-xs font-medium">{project.year}</span>
          </div>
        </Reveal>
      </section>

      {/* --- Project metadata --- */}
      <section className="px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
        <div className="grid grid-cols-1 gap-10 border-y border-line py-9 sm:grid-cols-3 sm:gap-8">
          {[
            ['Client', project.client || '—'],
            ['Year', project.year || '—'],
            ['Services', services.join(' / ') || '—'],
          ].map(([label, value], index) => (
            <Reveal key={label} delay={stagger(index)}>
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-fg-3">
                {label}
              </div>
              <div className="mt-3 text-lg font-bold leading-snug text-fg sm:text-xl">
                {value}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- Project story --- */}
      <section
        id="project-overview"
        className="px-5 pb-20 sm:px-10 sm:pb-28 lg:px-16"
      >
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <Reveal>
            <div className="mb-4 text-[10px] font-bold uppercase tracking-[0.22em] text-brand">
              Behind The Work
            </div>
            <h2 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
              Every project starts with a <span className="text-fg-3">purpose.</span>
            </h2>
          </Reveal>

          <Reveal>
            <p className="max-w-sm text-sm leading-relaxed text-fg-2">
              A closer look at the thinking, creative decisions and strategy
              behind this project.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {SECTIONS.map((section, index) => (
            <Reveal
              key={section.key}
              delay={stagger(index % 2)}
              className="h-full"
            >
              <article className="group flex h-full min-h-[270px] flex-col justify-between rounded-2xl border border-line bg-[var(--bg-secondary)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 sm:min-h-[310px] sm:p-10">
                <div className="flex items-start justify-between gap-4">
                  <span className="text-xs font-bold tracking-widest text-brand">
                    {section.number}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-fg-3 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand" />
                </div>

                <div>
                  <div className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-fg-3">
                    {section.description}
                  </div>
                  <h3 className="mb-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {section.label}
                  </h3>
                  <p className="max-w-lg text-sm leading-relaxed text-fg-2">
                    {project[section.key]}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* --- Deliverables --- */}
      <section className="px-5 pb-20 sm:px-10 sm:pb-28 lg:px-16">
        <div className="flex flex-col gap-8 border-y border-line py-10 md:flex-row md:items-start md:justify-between">
          <Reveal>
            <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              What We Delivered
            </div>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              The Scope
            </h2>
          </Reveal>

          <Reveal className="flex max-w-2xl flex-wrap gap-2">
            {services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-line px-5 py-3 text-xs font-semibold text-fg-2 transition-colors hover:border-brand hover:text-brand"
              >
                {service}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* --- Visual showcase --- */}
      <section className="px-3 pb-24 sm:px-6 sm:pb-32 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 px-2 sm:flex-row sm:items-end sm:px-6">
          <Reveal>
            <div className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
              The Visual Experience
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              A closer look.
            </h2>
          </Reveal>

          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-fg-3">
              Project Gallery / 04
            </span>
          </Reveal>
        </div>

        <div className="space-y-4">
          <Reveal className="group relative aspect-[21/9] overflow-hidden rounded-2xl bg-[var(--bg-secondary)] sm:rounded-3xl">
            <Img
              src={project.banner1}
              alt={`${project.title} showcase 1`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </Reveal>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {[project.banner2, project.banner3].map((src, index) => (
              <Reveal
                key={src || index}
                delay={stagger(index)}
                className="group aspect-[4/3] overflow-hidden rounded-2xl bg-[var(--bg-secondary)]"
              >
                <Img
                  src={src}
                  alt={`${project.title} showcase ${index + 2}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
              </Reveal>
            ))}
          </div>

          <Reveal className="group aspect-[21/9] overflow-hidden rounded-2xl bg-[var(--bg-secondary)] sm:rounded-3xl">
            <Img
              src={project.banner4}
              alt={`${project.title} showcase 4`}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
            />
          </Reveal>
        </div>
      </section>

      {/* --- Next project --- */}
      {next && (
        <section className="px-5 pb-16 sm:px-10 sm:pb-24 lg:px-16">
          <Reveal className="relative overflow-hidden rounded-3xl border border-line bg-[var(--bg-secondary)] p-8 sm:p-12 lg:p-16">
            <div className="relative z-10 flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <div>
                <div className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand">
                  What's Next
                </div>
                <div className="mb-3 text-sm font-medium text-fg-3">
                  Next Case Study
                </div>
                <h2 className="max-w-2xl text-4xl font-extrabold tracking-tight sm:text-6xl">
                  {next.title}
                  <span className="text-brand">.</span>
                </h2>
              </div>

              <Button to={`/work/${next.slug}`} size="md">
                Explore Next Project <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            <div className="pointer-events-none absolute -bottom-24 -right-12 h-72 w-72 rounded-full bg-brand/5 blur-3xl" />
          </Reveal>
        </section>
      )}
    </PageShell>
  )
}