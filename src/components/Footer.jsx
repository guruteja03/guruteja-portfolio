import { ArrowUp } from 'lucide-react'

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="w-full border-t border-white/10 bg-[#050505] py-8">
      <div className="mx-auto flex w-full flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 md:px-12 lg:px-[5.2%]">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <a
            href="#top"
            className="font-heading text-[20px] font-extrabold tracking-[-0.02em] text-white"
          >
            GURUTEJA<span className="text-[#20F000]">.</span>
          </a>
          <span className="text-[12.5px] text-[#BDBDBD]">
            © {CURRENT_YEAR} Vedulla Guruteja
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <nav aria-label="Footer Navigation" className="flex items-center gap-5">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-[12px] font-medium uppercase tracking-[0.06em] text-[#BDBDBD] transition-colors hover:text-[#20F000]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#top"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 text-[#D8D8D8] transition-colors hover:border-[#20F000] hover:text-[#20F000]"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
          </a>
        </div>
      </div>
    </footer>
  )
}
