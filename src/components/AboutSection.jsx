import { motion } from 'framer-motion'
import { Award, GraduationCap, MapPin } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION, PROFILE } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-label="About Vedulla Guruteja"
      className="relative w-full overflow-x-clip border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      {/* Subtle atmospheric emerald glow echoing hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[12%] h-[360px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,130,6,0.16)_0%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-[5.2%]">
        <SectionHeading
          index="01"
          eyebrow="About"
          titleWhite="ABOUT"
          titleGreen="ME"
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Summary + Location + Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-10"
          >
            <div>
              <p className="text-[15px] sm:text-[16px] md:text-[17px] leading-[1.72] text-[#D8D8D8]">
                {PROFILE.summary}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-[#BDBDBD]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#20F000]" strokeWidth={2} />
                  {PROFILE.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-[6px] w-[6px] rounded-full bg-[#20F000] shadow-[0_0_8px_#20F000]"
                  />
                  {PROFILE.availability}
                </span>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="mb-5 flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
                <Award className="h-4 w-4 text-[#20F000]" strokeWidth={2} />
                <span>Certifications</span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="group rounded-xl border border-white/10 bg-white/[0.025] p-4 transition-colors duration-200 hover:border-[#20F000]/45 hover:bg-[#001B08]/45"
                  >
                    <p className="text-[13.5px] font-semibold leading-[1.35] text-white">
                      {cert.title}
                    </p>
                    <p className="mt-1.5 text-[12px] text-[#BDBDBD]">
                      {cert.issuer}
                    </p>
                    <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.06em] text-[#20F000]">
                      {cert.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="mb-5 flex items-center gap-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
              <GraduationCap className="h-4 w-4 text-[#20F000]" strokeWidth={2} />
              <span>Education</span>
            </div>

            <div className="relative space-y-4 border-l border-white/15 pl-6 sm:pl-7">
              {EDUCATION.map((edu, idx) => (
                <div
                  key={edu.degree}
                  className="relative rounded-xl border border-white/10 bg-white/[0.025] p-5 transition-colors duration-200 hover:border-[#20F000]/45 hover:bg-[#001B08]/40"
                >
                  {/* Timeline marker dot */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[31px] sm:-left-[35px] top-6 h-2.5 w-2.5 rounded-full border-2 border-[#050505] ${
                      idx === 0
                        ? 'bg-[#20F000] shadow-[0_0_10px_#20F000]'
                        : 'bg-white/40'
                    }`}
                  />

                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-[16px] sm:text-[17px] font-bold text-white leading-[1.3]">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-[13px] font-medium text-[#20F000]">
                        {edu.detail}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-[11px] font-medium tracking-[0.04em] text-[#D8D8D8]">
                      {edu.period}
                    </span>
                  </div>

                  <p className="mt-3 text-[13.5px] text-[#BDBDBD]">
                    {edu.institution}
                  </p>

                  <p className="mt-2.5 text-[12.5px] font-semibold text-white">
                    {edu.score}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
