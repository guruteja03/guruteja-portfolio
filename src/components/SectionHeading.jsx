import { motion } from 'framer-motion'

export default function SectionHeading({ index, eyebrow, titleWhite, titleGreen, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-14"
    >
      <div className="flex items-center gap-3 text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.16em] text-[#BDBDBD]">
        <span className="text-[#20F000] font-bold">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-[#20F000]/70" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-heading mt-3.5 text-[30px] sm:text-[38px] md:text-[44px] font-extrabold uppercase tracking-[-0.02em] leading-[1.05]">
        <span className="text-white">{titleWhite}</span>{' '}
        <span className="text-[#20F000]">{titleGreen}</span>
      </h2>

      {subtitle && (
        <p className="mt-3.5 max-w-[640px] text-[14px] sm:text-[15px] leading-[1.6] text-[#BDBDBD]">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
