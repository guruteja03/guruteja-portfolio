import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import portraitImg from '../assets/portrait-bw.png'
import Header from './Header'
import SocialLinks from './SocialLinks'
import TargetIcon from './TargetIcon'

const EXPERTISE_ITEMS = [
  'Software Development',
  'AI & Computer Vision',
  'Full Stack Applications',
  'Problem Solving',
]

export default function HeroSection() {
  return (
    <section
      id="top"
      aria-label="Hero"
      className="hero-atmosphere relative flex min-h-screen lg:h-screen lg:min-h-[680px] w-full flex-col overflow-x-clip lg:overflow-hidden"
    >
      {/* Persistent Top Header */}
      <Header />

      {/* Main Hero Canvas */}
      <div className="relative flex flex-1 flex-col justify-between lg:block">
        {/* ============================================================
            LAYER 1: GIANT "PORTFOLIO" BACKGROUND TYPOGRAPHY
            Sits strictly behind the portrait and foreground text
        ============================================================ */}
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="pointer-events-none select-none z-0 mt-1 lg:mt-0 lg:absolute lg:inset-x-0 lg:top-[0.4%] flex justify-center px-4 sm:px-6 lg:px-[4.8%]"
        >
          <span
            className="portfolio-backdrop-text font-display-condensed font-bold uppercase block w-full text-center whitespace-nowrap leading-[0.88] tracking-[0.015em] text-[22vw] sm:text-[21.5vw] lg:text-[min(22.4vw,41vh)] lg:scale-y-[1.28] lg:scale-x-[1.06] lg:origin-top"
          >
            PORTFOLIO
          </span>
        </motion.div>

        {/* ============================================================
            LAYER 2: CENTRAL HIGH-CONTRAST B&W PORTRAIT
            Real uploaded photograph (background removed, B&W graded)
        ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none select-none z-10 relative mx-auto -mt-[12vw] sm:-mt-[11vw] w-[86%] max-w-[440px] lg:mt-0 lg:max-w-none lg:w-auto lg:h-[94%] lg:aspect-square lg:absolute lg:bottom-0 lg:left-1/2 lg:-translate-x-[49.5%]"
        >
          <img
            src={portraitImg}
            alt="Portrait of Vedulla Guruteja"
            className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            draggable={false}
          />
          {/* Subtle bottom fade only on mobile where portrait transitions into text */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent lg:hidden"
          />
        </motion.div>

        {/* ============================================================
            LAYER 3: LEFT INTRODUCTION CONTENT
        ============================================================ */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 px-6 pb-8 pt-2 sm:px-10 lg:px-0 lg:pb-0 lg:pt-0 lg:absolute lg:left-[5.2%] lg:bottom-[4.8%] lg:max-w-[38%]"
        >
          {/* Handwritten Green Greeting */}
          <p className="font-script text-[48px] sm:text-[56px] lg:text-[clamp(48px,4.8vw,72px)] leading-[0.84] text-[#20F000] [-webkit-text-stroke:0.45px_#20F000] -mb-0.5 lg:-mb-0.5 -rotate-[2deg] origin-left">
            Hello, I&apos;m
          </p>

          {/* Uppercase Name */}
          <p className="font-heading text-[22px] sm:text-[26px] lg:text-[clamp(22px,2.25vw,34px)] font-bold uppercase tracking-[0.015em] text-white leading-[1.15]">
            VEDULLA GURUTEJA
          </p>

          {/* Primary Professional Title */}
          <h1 className="font-heading mt-1 text-[30px] sm:text-[36px] lg:text-[clamp(30px,3.05vw,46px)] font-extrabold uppercase tracking-[-0.015em] leading-[1.03]">
            <span className="block text-white">ASPIRING</span>
            <span className="block whitespace-nowrap">
              <span className="text-[#20F000]">SOFTWARE</span>{' '}
              <span className="text-white">ENGINEER</span>
            </span>
          </h1>

          {/* Small Green Horizontal Accent Line */}
          <div
            aria-hidden="true"
            className="mt-3.5 lg:mt-4 h-[2.5px] w-10 lg:w-12 bg-[#20F000]"
          />

          {/* Short Supporting Description */}
          <p className="mt-3.5 lg:mt-4 max-w-[420px] lg:max-w-[440px] text-[13.5px] sm:text-[14.5px] lg:text-[clamp(13px,1.02vw,15px)] font-normal leading-[1.52] text-[#D8D8D8]">
            Building intelligent applications and solving{' '}
            <span className="whitespace-nowrap">real-world</span>
            <br className="hidden lg:inline" /> problems through software engineering.
          </p>

          {/* Action Buttons */}
          <div className="mt-5 lg:mt-6 flex flex-wrap items-center gap-3 lg:gap-3.5">
            <motion.a
              href="#projects"
              id="btn-view-projects"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-[#20F000] px-5 py-2.5 lg:px-5 lg:py-[10px] text-[12.5px] sm:text-[13px] font-semibold text-[#050505] shadow-[0_0_24px_rgba(32,240,0,0.22)] transition-shadow duration-200 hover:shadow-[0_0_32px_rgba(32,240,0,0.42)]"
            >
              <span>View My Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </motion.a>

            <motion.a
              href="/Vedulla_Guruteja_Resume.pdf"
              download="Vedulla_Guruteja_Resume.pdf"
              id="btn-download-resume"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#20F000]/75 bg-[#050505]/70 px-5 py-2.5 lg:px-5 lg:py-[10px] text-[12.5px] sm:text-[13px] font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#20F000] hover:bg-[#001B08]/90"
            >
              <span>Download Resume</span>
              <Download
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                strokeWidth={2.1}
              />
            </motion.a>
          </div>

          {/* GitHub & LinkedIn Icons */}
          <SocialLinks className="mt-5 lg:mt-6" />
        </motion.div>

        {/* ============================================================
            LAYER 4: RIGHT EXPERTISE & VALUE PROPOSITION CONTENT
        ============================================================ */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 px-6 pb-12 pt-4 sm:px-10 lg:px-0 lg:pb-0 lg:pt-0 lg:absolute lg:right-[5.2%] lg:bottom-[16.5%]"
        >
          {/* Target Icon + Statement */}
          <div className="flex items-center gap-3 lg:gap-3.5">
            <TargetIcon className="h-[46px] w-[46px] lg:h-[52px] lg:w-[52px] shrink-0" />
            <p className="font-heading text-[14.5px] sm:text-[15.5px] lg:text-[clamp(14px,1.12vw,17px)] font-semibold leading-[1.35] text-white">
              <span className="block">Turning ideas into</span>
              <span className="block whitespace-nowrap">
                practical{' '}
                <span className="text-[#20F000] font-bold">software solutions.</span>
              </span>
            </p>
          </div>

          {/* Core Expertise List */}
          <ul
            aria-label="Core Expertise"
            className="mt-7 lg:mt-11 lg:pl-1.5 space-y-2.5 lg:space-y-3"
          >
            {EXPERTISE_ITEMS.map((item, idx) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.4 + idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex items-center gap-3.5 text-[14px] sm:text-[15px] lg:text-[clamp(13.5px,1.08vw,16px)] font-normal tracking-[0.015em] text-[#EAEAEA]"
              >
                <span
                  aria-hidden="true"
                  className="text-[17px] font-semibold leading-none text-[#20F000]"
                >
                  +
                </span>
                <span>{item}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
