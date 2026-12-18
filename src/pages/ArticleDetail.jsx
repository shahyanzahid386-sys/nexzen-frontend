
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import usePageTitle from '@/hooks/usePageTitle'
import { getArticle, getNextArticle } from '@/data/articles'
import PageShell from '@/components/PageShell'
import BackBar from '@/components/BackBar'
import Img from '@/components/Img'
import Reveal, { stagger } from '@/components/Reveal'
import NotFound from './NotFound'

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

export default function ArticleDetail() {
  const { slug } = useParams()
  const article = getArticle(slug)
  const next = getNextArticle(slug)

  usePageTitle(article?.title)

  if (!article) return <NotFound kind="article" />

  return (
    <PageShell className="mx-auto w-full max-w-[1500px] space-y-0 pt-8">

      {/* TOP BAR */}
      <div className="px-5 sm:px-10 lg:px-16">
        <BackBar to="/journal" label="Back to Journal">
          <div className="flex flex-wrap items-center justify-end gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-fg-3">
            <span className="text-brand">{article.category}</span>
            <span>•</span>
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
        </BackBar>
      </div>

      {/* ARTICLE HERO */}
      <section className="px-5 pb-16 pt-16 sm:px-10 sm:pb-24 lg:px-16">
        <Reveal>
          <SectionLabel>THE JOURNAL / {article.category}</SectionLabel>

          <h1 className="mt-9 max-w-7xl text-[clamp(3rem,8vw,7.5rem)] font-semibold leading-[0.92] tracking-[-0.08em] text-fg">
            {article.title}
            <span className="text-brand">.</span>
          </h1>

          <div className="mt-10 grid gap-8 border-t border-line pt-7 lg:grid-cols-[1fr_320px] lg:items-end">
            <p className="max-w-4xl text-lg leading-relaxed text-fg-2 sm:text-xl">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-[0.15em] text-fg-3 lg:justify-end">
              <span>{article.date}</span>
              <span className="h-1 w-1 rounded-full bg-brand" />
              <span>{article.readTime}</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ARTICLE IMAGE */}
      <section className="px-5 sm:px-10 lg:px-16">
        <Reveal>
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface">
            <Img
              src={article.image}
              alt={article.title}
              loading="eager"
              className="h-full w-full object-cover"
            />

            <div className="absolute bottom-5 left-5 bg-[#111111] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white sm:bottom-8 sm:left-8">
              NEXZEN DIGITAL / JOURNAL
            </div>
          </div>
        </Reveal>
      </section>

      {/* ARTICLE CONTENT */}
      <section className="px-5 py-20 sm:px-10 sm:py-28 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[220px_minmax(0,760px)_1fr]">

          {/* ARTICLE META */}
          <aside>
            <div className="border-t border-line pt-5 lg:sticky lg:top-24">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-fg-3">
                In this story
              </span>

              <div className="mt-5 text-sm font-semibold text-fg">
                {article.category}
              </div>

              <div className="mt-2 text-xs leading-6 text-fg-3">
                {article.date}
              </div>

              <div className="mt-1 text-xs text-fg-3">
                {article.readTime}
              </div>

              <Link
                to="/journal"
                className="mt-8 inline-flex items-center gap-2 text-xs font-bold text-fg-2 transition-colors hover:text-brand"
              >
                <ArrowLeft size={14} />
                All articles
              </Link>
            </div>
          </aside>

          {/* READING COLUMN */}
          <article className="min-w-0">
            <Reveal>
              <SectionLabel>THE STORY</SectionLabel>
            </Reveal>

            <div className="mt-8 space-y-8">
              {article.content.map((paragraph, index) => (
                <Reveal
                  key={index}
                  delay={stagger(index)}
                  as="p"
                  y={16}
                  className="text-base leading-[1.95] text-fg-2 sm:text-lg"
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-14 border-t border-line pt-7">
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-fg-3">
                End of Article
              </span>

              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.05em] text-fg sm:text-3xl">
                Keep exploring.
              </h2>

              <p className="mt-3 text-sm leading-7 text-fg-2">
                Discover more ideas and perspectives from the Nexzen Journal.
              </p>

              <Link
                to="/journal"
                className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-fg transition-colors hover:text-brand"
              >
                Explore all stories
                <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </article>

          <div className="hidden lg:block" />
        </div>
      </section>

      {/* NEXT ARTICLE */}
      {next && next.slug !== article.slug && (
        <section className={`${FULL_WIDTH_SECTION} py-16 sm:py-24`}>
          <div className={INNER_CONTAINER}>
            <Reveal>
              <SectionLabel>
                <span className="text-white/55">Continue Reading</span>
              </SectionLabel>

              <Link
                to={`/journal/${next.slug}`}
                className="group mt-9 grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"
              >
                <div className="relative aspect-[5/3] overflow-hidden bg-white/5">
                  <Img
                    src={next.image}
                    alt={next.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>

                <div>
                  <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand">
                    {next.category} / {next.readTime}
                  </div>

                  <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.06em] text-white transition-opacity group-hover:opacity-65 sm:text-5xl lg:text-6xl">
                    {next.title}
                  </h2>

                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/50">
                    {next.excerpt}
                  </p>

                  <div className="mt-8 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-white">
                    Read Next
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      )}

    </PageShell>
  )
}
