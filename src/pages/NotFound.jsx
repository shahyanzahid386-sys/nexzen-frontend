import usePageTitle from '@/hooks/usePageTitle'
import PageShell from '@/components/PageShell'
import Button from '@/components/Button'
import Reveal from '@/components/Reveal'

const COPY = {
  project: { back: '/work', label: 'View all work', text: "We couldn't find that case study." },
  article: { back: '/journal', label: 'Browse the journal', text: "We couldn't find that essay." },
  page: { back: '/work', label: 'Explore work', text: "The page you're looking for doesn't exist or has moved." },
}

export default function NotFound({ kind = 'page' }) {
  usePageTitle('Page not found')
  const c = COPY[kind] ?? COPY.page

  return (
    <PageShell className="max-w-3xl pt-24 sm:pt-32">
      <Reveal className="space-y-6 text-center">
        <div className="text-xs font-bold tracking-widest text-brand uppercase">Error 404</div>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Page not found.</h1>
        <p className="text-base text-fg-2">{c.text}</p>
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
          <Button to="/">Back to Home</Button>
          <Button to={c.back} variant="secondary">
            {c.label}
          </Button>
        </div>
      </Reveal>
    </PageShell>
  )
}
