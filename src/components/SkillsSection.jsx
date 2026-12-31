import { motion } from 'framer-motion'
import { SKILL_GROUPS } from '../data/portfolioData'
import SectionHeading from './SectionHeading'

export default function SkillsSection() {
  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative w-full overflow-x-clip border-t border-white/10 bg-[#050505] py-20 md:py-28"
    >
      {/* Subtle atmospheric emerald glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[-5%] h-[360px] w-[460px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,130,6,0.14)_0%,transparent_72%)]"
      />

      <div className="relative z-10 mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-[5.2%]">
        <SectionHeading
          index="03"
          eyebrow="Capabilities"
          titleWhite="TECHNICAL"
          titleGreen="SKILLS"
          subtitle="Core languages, computer science fundamentals, databases, backend frameworks, AI workflows, data analysis, and developer tools."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors duration-200 hover:border-[#20F000]/40 hover:bg-[#001B08]/35"
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-3.5">
                <h3 className="font-heading text-[16px] font-bold tracking-[-0.01em] text-white">
                  {group.title}
                </h3>
                <span className="font-display-condensed text-[18px] font-bold leading-none text-[#20F000]">
                  {group.index}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 text-[13.5px] leading-[1.45] text-[#DCDCDC]"
                  >
                    <span
                      aria-hidden="true"
                      className="text-[15px] font-bold leading-none text-[#20F000]"
                    >
                      +
                    </span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
