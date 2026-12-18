// ============================================================================
// 1. IMPORTS & LAYOUT CONSTANTS
// ============================================================================
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import usePageTitle from '@/hooks/usePageTitle'
import { supabase } from '@/lib/supabase'
import {
  articles as fallbackArticles,
  articleCategories as fallbackCategories,
} from '@/data/articles'
import PageShell from '@/components/PageShell'
import BackBar from '@/components/BackBar'
import FilterPills from '@/components/FilterPills'
import ArticleCard from '@/components/ArticleCard'
import NewsletterCard from '@/components/NewsletterCard'
import Reveal, { stagger } from '@/components/Reveal'
import Img from '@/components/Img'

const ALL = 'All'

const INNER_CONTAINER = 'mx-auto w-full max-w-[1500px]'

const FULL_WIDTH_SECTION =
  'w-full bg-[#111111] px-5 text-white sm:px-10 lg:px-16'

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-fg-3">
      <span className="h-px w-7 bg-brand" />
      {children}
    </div>
  )
}

// ============================================================================
// 2. DATA NORMALIZER (Supabase Row -> Journal UI Shape)
// ============================================================================
const normalizeArticle = (row) => ({
  ...row,
  excerpt: row.excerpt || row.summary || '',
  image: row.image || row.cover_image || row.coverImage || '',
  date:
    row.date ||
    (row.published_at || row.created_at
      ? new Date(row.published_at || row.created_at).toLocaleDateString(
        'en-US',
        { month: 'short', day: 'numeric', year: 'numeric' }
      )
      : ''),
  readTime: row.read_time || row.readTime || '4 min read',
})

// ============================================================================
// 3. MAIN COMPONENT & SUPABASE FETCH
// ============================================================================
export default function Journal() {
  usePageTitle('Journal')

  const [articles, setArticles] = useState(fallbackArticles)
  const [filter, setFilter] = useState(ALL)

  // --- Fetch published articles from Supabase with static fallback ---
  useEffect(() => {
    let active = true

    async function loadArticles() {
      const { data, error } = await supabase
        .from('journal_posts')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })

      if (!active || error || !Array.isArray(data) || data.length === 0) return

      setArticles(data.map(normalizeArticle))
    }

    loadArticles()
    return () => {
      active = false
    }
  }, [])

  // --- Dynamic categories derived from loaded articles ---
  const articleCategories = useMemo(() => {
    const derived = [...new Set(articles.map((a) => a.category).filter(Boolean))]
    return derived.length > 0 ? derived : fallbackCategories
  }, [articles])

  const visible = useMemo(
    () =>
      filter === ALL
        ? articles
        : articles.filter((article) => article.category === filter),
    [articles, filter]
  )

  const featured = articles[0]

  const archive = visible.filter((article) => article.slug !== featured?.slug)

  const showFeatured = filter === ALL && featured

  // ==========================================================================
  // 4. RENDER
  // ==========================================================================
  return (
    <PageShell className="mx-auto w-full max-w-[1500px] space-y-0 pt-8">
      {/* --- Header --- */}
      <div className="px-5 sm:px-10 lg:px-16">
        <BackBar>
          <span className="text-xs font-semibold text-fg-3">
            Start a Conversation
          </span>
        </BackBar>
      </div>

      {/* --- Hero --- */}
      <section className="px-5 pb-20 pt-16 sm:px-10 sm:pb-28 lg:px-16">
        <Reveal>
          <SectionLabel>THE NEXZEN JOURNAL / VOL. 01</SectionLabel>

          <div className="mt-9 grid gap-10 lg:grid-cols-[1fr_320px] lg:items-end">
            <h1 className="max-w-7xl text-[clamp(3.5rem,10vw,9rem)] font-semibold leading-[0.88] tracking-[-0.085em] text-fg">
              Ideas that
              <br />
              shape <span className="font-normal italic">what's next</span>
              <span className="text-brand">.</span>
            </h1>

            <div className="pb-2">
              <p className="text-sm leading-7 text-fg-2">
                A collection of perspectives on design, brand strategy,
                technology and the digital experiences shaping modern business.
              </p>

              <a
                href="#journal-articles"
                className="mt-7 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-fg transition-colors hover:text-brand"
              >
                Explore the journal
                <ArrowDown size={15} />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-3">
              Independent thinking for ambitious brands
            </span>

            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-3">
              {articles.length.toString().padStart(2, '0')} Published Stories
            </span>
          </div>
        </Reveal>
      </section>

      {/* --- Featured article --- */}
      {showFeatured && (
        <section className={`${FULL_WIDTH_SECTION} py-16 sm:py-24`}>
          <div className={INNER_CONTAINER}>
            <Reveal>
              <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
                <SectionLabel>
                  <span className="text-white/60">Featured Story</span>
                </SectionLabel>

                <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">
                  01 / Editor's Selection
                </span>
              </div>

              <Link
                to={`/journal/${featured.slug}`}
                className="group grid gap-9 lg:grid-cols-[1.3fr_0.7fr] lg:items-center"
              >
                <div className="relative aspect-[5/3] overflow-hidden bg-[#202020]">
                  <Img
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                  />

                  <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight size={21} />
                  </div>
                </div>

                <div className="flex flex-col py-2 lg:pl-5">
                  <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.17em] text-white/45">
                    <span className="text-brand">{featured.category}</span>
                    <span className="h-1 w-1 rounded-full bg-white/40" />
                    <span>{featured.date}</span>
                  </div>

                  <h2 className="mt-7 text-3xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-4xl lg:text-5xl">
                    {featured.title}
                  </h2>

                  <p className="mt-6 text-sm leading-7 text-white/55">
                    {featured.excerpt}
                  </p>

                  <div className="mt-9 flex items-center justify-between border-t border-white/20 pt-5">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.17em] text-white/65">
                      {featured.readTime}
                    </span>

                    <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-white">
                      Read Article
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

      {/* --- Article archive --- */}
      <section
        id="journal-articles"
        className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16"
      >
        <Reveal>
          <div className="flex flex-col justify-between gap-7 border-b border-line pb-9 sm:flex-row sm:items-end">
            <div>
              <SectionLabel>FROM THE JOURNAL</SectionLabel>

              <h2 className="mt-6 text-4xl font-semibold tracking-[-0.07em] text-fg sm:text-6xl">
                More to <span className="font-normal italic">explore.</span>
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-7 text-fg-2">
              Ideas and insights for creating brands and experiences
              that stand apart.
            </p>
          </div>
        </Reveal>

        <div className="border-b border-line py-7">
          <FilterPills
            label="Filter essays by category"
            options={[ALL, ...articleCategories]}
            value={filter}
            onChange={setFilter}
          />
        </div>

        {archive.length > 0 ? (
          <div
            key={filter}
            className="grid grid-cols-1 gap-x-8 gap-y-14 pt-10 md:grid-cols-2"
          >
            {archive.map((article, index) => (
              <Reveal
                key={article.slug}
                delay={stagger(index)}
                className="h-full"
              >
                <ArticleCard article={article} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="py-16 text-sm text-fg-3">
            {visible.length === 0
              ? 'No articles found in this category.'
              : 'You are viewing the featured story.'}
          </div>
        )}
      </section>

      {/* --- Editorial statement --- */}
      <section className={`${FULL_WIDTH_SECTION} py-20 sm:py-28`}>
        <div className={INNER_CONTAINER}>
          <Reveal>
            <SectionLabel>
              <span className="text-white/60">Our Perspective</span>
            </SectionLabel>

            <h2 className="mt-8 max-w-6xl text-4xl font-semibold leading-[1.1] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
              Better digital experiences begin with
              <span className="font-normal italic text-white/45">
                {' '}better questions.
              </span>
            </h2>

            <div className="mt-10 flex items-center gap-3">
              <span className="h-px w-8 bg-brand" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/45">
                Nexzen Digital
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --- Newsletter --- */}
      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <Reveal>
          <NewsletterCard />
        </Reveal>
      </section>
    </PageShell>
  )
}