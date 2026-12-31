import { motion } from 'framer-motion'

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'SKILLS', href: '#skills' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 w-full px-5 sm:px-8 md:px-12 lg:px-[5.2%] pt-5 md:pt-6"
    >
      {/* Top row: Brand left, Availability right */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pb-2.5 md:pb-3">
        <a
          href="#top"
          id="brand-logo"
          className="font-heading text-[22px] sm:text-[26px] md:text-[29px] font-extrabold tracking-[-0.02em] leading-none text-white select-none"
        >
          GURUTEJA<span className="text-[#20F000]">.</span>
        </a>

        <div className="flex items-center gap-2.5 md:gap-3">
          <span className="text-[9.5px] sm:text-[11px] md:text-[11.5px] font-medium uppercase tracking-[0.06em] text-white/90 leading-none">
            OPEN TO INTERNSHIPS &amp; PLACEMENT OPPORTUNITIES
          </span>
          <span
            aria-hidden="true"
            className="inline-block h-[6px] w-[6px] md:h-[7px] md:w-[7px] shrink-0 rounded-full bg-[#20F000] shadow-[0_0_8px_#20F000]"
          />
        </div>
      </div>

      {/* Thin horizontal divider */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-white/30 via-white/25 to-white/20"
      />

      {/* Second row: Right-aligned navigation links */}
      <nav
        aria-label="Primary Navigation"
        className="flex items-center justify-end gap-5 sm:gap-7 md:gap-9 lg:gap-10 pt-2.5 md:pt-3"
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.label}
            href={item.href}
            id={`nav-${item.label.toLowerCase()}`}
            className="text-[11px] sm:text-[12px] md:text-[12.5px] font-medium uppercase tracking-[0.05em] text-white/85 transition-colors duration-200 hover:text-[#20F000]"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </motion.header>
  )
}
