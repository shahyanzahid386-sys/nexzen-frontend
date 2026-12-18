
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import Img from './Img'

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="group block h-full"
    >
      {/* Cinematic Project Image */}
      <div className="relative aspect-[5/4] overflow-hidden bg-surface">
        <Img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-90" />

        <div className="absolute left-6 top-6">
          <span className="border border-white/40 bg-black/20 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
            {project.category}
          </span>
        </div>

        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
          <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/70">
            Project / {project.year}
          </span>

          <div className="flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={21} />
          </div>
        </div>
      </div>

      {/* Editorial Project Information */}
      <div className="pt-6">
        <div className="flex items-start justify-between gap-5">
          <h3 className="max-w-[85%] text-3xl font-semibold leading-[1.05] tracking-[-0.055em] text-fg transition-colors duration-300 group-hover:text-fg-2 sm:text-4xl lg:text-[42px]">
            {project.title}
          </h3>

          <ArrowUpRight
            size={22}
            className="mt-1 shrink-0 text-fg-3 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>

        <p className="mt-4 max-w-xl text-sm leading-7 text-fg-2">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-4">
          {project.services.slice(0, 3).map((service, index) => (
            <span
              key={service}
              className="text-[9px] font-semibold uppercase tracking-[0.15em] text-fg-3"
            >
              {service}
              {index < Math.min(project.services.length, 3) - 1 && (
                <span className="ml-3 text-fg-3/50">/</span>
              )}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
