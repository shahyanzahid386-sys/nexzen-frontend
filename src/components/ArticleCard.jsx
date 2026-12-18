
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Img from './Img'

export default function ArticleCard({ article }) {
  return (
    <Link
      to={`/journal/${article.slug}`}
      className="group flex h-full flex-col"
    >
      {/* Editorial image */}
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-surface">
        <Img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-black opacity-0 translate-y-2 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={20} />
        </div>
      </div>

      {/* Article content */}
      <div className="flex flex-1 flex-col pt-6">
        <div className="mb-4 flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-3">
          <span className="text-fg">{article.category}</span>
          <span className="h-1 w-1 rounded-full bg-current" />
          <span>{article.date}</span>
          <span className="h-1 w-1 rounded-full bg-current" />
          <span>{article.readTime}</span>
        </div>

        <h3 className="max-w-md text-2xl sm:text-[28px] font-semibold leading-[1.12] tracking-[-0.045em] text-fg transition-opacity duration-300 group-hover:opacity-60">
          {article.title}
        </h3>

        <p className="mt-4 max-w-md text-sm leading-7 text-fg-2">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-line pt-5 mt-7">
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-fg-3">
            Read the story
          </span>
          <ArrowUpRight
            size={17}
            className="text-fg transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </div>
    </Link>
  )
}
