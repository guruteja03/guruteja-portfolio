import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import SectionHeading from './SectionHeading'
import SocialLinks from './SocialLinks'

export default function ContactSection() {
  const [copiedField, setCopiedField] = useState(null)

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2000)
    } catch {
      // Silently ignore clipboard denial in restricted contexts
    }
  }

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative w-full overflow-x-clip border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      {/* Subtle emerald glow behind contact card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-[8%] h-[380px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(18,150,6,0.18)_0%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-[5.2%]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          {/* Left Column: Heading + CTAs */}
          <div className="lg:col-span-6">
            <SectionHeading
              index="04"
              eyebrow="Contact"
              titleWhite="GET IN"
              titleGreen="TOUCH"
              subtitle="Currently seeking internship and placement opportunities in software engineering, backend development, and AI. Feel free to reach out directly."
            />

            <div className="-mt-4 flex flex-wrap items-center gap-3.5">
              <motion.a
                href={PROFILE.emailHref}
                id="contact-email-cta"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-[#20F000] px-6 py-3 text-[13px] font-semibold text-[#050505] shadow-[0_0_24px_rgba(32,240,0,0.22)] transition-shadow duration-200 hover:shadow-[0_0_32px_rgba(32,240,0,0.42)]"
              >
                <Mail className="h-4 w-4" strokeWidth={2.2} />
                <span>Send an Email</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </motion.a>

              <motion.a
                href={PROFILE.resumeUrl}
                download="Vedulla_Guruteja_Resume.pdf"
                id="contact-resume-cta"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#20F000]/75 bg-[#050505]/70 px-6 py-3 text-[13px] font-medium text-white transition-colors duration-200 hover:border-[#20F000] hover:bg-[#001B08]/90"
              >
                <span>Download Resume</span>
                <Download className="h-3.5 w-3.5" strokeWidth={2.1} />
              </motion.a>
            </div>

            <div className="mt-7">
              <SocialLinks showWhatsApp showInstagram />
            </div>
          </div>

          {/* Right Column: Direct Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-3.5"
          >
            {/* Email Card */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:p-5 transition-colors duration-200 hover:border-[#20F000]/45">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#20F000]/30 bg-[#001B08]/80 text-[#20F000]">
                  <Mail className="h-4.5 w-4.5" strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BDBDBD]">
                    Email
                  </p>
                  <a
                    href={PROFILE.emailHref}
                    className="mt-0.5 block break-all sm:truncate text-[13px] sm:text-[15px] font-medium text-white transition-colors hover:text-[#20F000]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/12 px-2.5 sm:px-3 py-1.5 text-[11.5px] font-medium text-[#D8D8D8] transition-colors hover:border-[#20F000]/60 hover:text-white cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#20F000]" />
                    <span className="hidden sm:inline text-[#20F000]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4 sm:p-5 transition-colors duration-200 hover:border-[#20F000]/45">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#20F000]/30 bg-[#001B08]/80 text-[#20F000]">
                  <Phone className="h-4.5 w-4.5" strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BDBDBD]">
                    Phone
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-0.5 block truncate text-[13px] sm:text-[15px] font-medium text-white transition-colors hover:text-[#20F000]"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/12 px-2.5 sm:px-3 py-1.5 text-[11.5px] font-medium text-[#D8D8D8] transition-colors hover:border-[#20F000]/60 hover:text-white cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#20F000]" />
                    <span className="hidden sm:inline text-[#20F000]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.025] p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#20F000]/30 bg-[#001B08]/80 text-[#20F000]">
                <MapPin className="h-4.5 w-4.5" strokeWidth={2} />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BDBDBD]">
                  Location
                </p>
                <p className="mt-0.5 text-[14px] sm:text-[15px] font-medium text-white">
                  {PROFILE.location}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
