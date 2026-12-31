import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter)

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="relative w-full overflow-x-clip border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      {/* Subtle atmospheric emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[-6%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(18,140,6,0.14)_0%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-[5.2%]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-8">
          <div className="mb-0">
            <SectionHeading
              index="02"
              eyebrow="Selected Work"
              titleWhite="FEATURED"
              titleGreen="PROJECTS"
              subtitle="Engineering projects spanning Retrieval-Augmented Generation, Spring Boot microservices, and OpenCV computer vision."
            />
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="-mt-6 mb-10 md:mt-0 md:mb-14 flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-lg px-3.5 py-2 text-[12px] font-medium tracking-[0.02em] transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#050505]'
                      : 'border border-white/12 bg-white/[0.02] text-[#D8D8D8] hover:border-[#20F000]/50 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-lg bg-[#20F000]"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#0A0C0A] p-6 sm:p-7 transition-colors duration-250 hover:border-[#20F000]/50 hover:bg-[#001B08]/35"
              >
                {/* Top Row: Index + Category + GitHub Link */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display-condensed text-[22px] font-bold leading-none text-[#20F000]">
                      {project.index}
                    </span>
                    <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
                    <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#BDBDBD]">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live app`}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#20F000]/40 px-2.5 py-1.5 text-[11px] font-medium text-[#20F000] transition-colors duration-200 hover:bg-[#20F000] hover:text-[#050505]"
                      >
                        Live app
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 text-white/80 transition-colors duration-200 hover:border-[#20F000] hover:bg-[#20F000] hover:text-[#050505]"
                      >
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="font-heading mt-5 text-[21px] sm:text-[23px] font-bold tracking-[-0.015em] text-white leading-[1.2]">
                  {project.title}
                </h3>
                <p className="mt-1 text-[13px] font-medium text-[#20F000]">
                  {project.subtitle}
                </p>

                {/* Short Summary */}
                <p className="mt-4 text-[13.5px] leading-[1.6] text-[#BDBDBD]">
                  {project.summary}
                </p>

                {/* Verified Technical Highlights */}
                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-[13px] leading-[1.55] text-[#D8D8D8]">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-[2px] text-[14px] font-bold leading-none text-[#20F000]"
                      >
                        +
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack Tags pinned to bottom */}
                <div className="mt-auto pt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-[#E5E5E5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
