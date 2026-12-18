import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Experience() {
  const { currentRole } = PERSONAL_INFO;

  return (
    <section id="experience" className="py-20 sm:py-24 border-b border-[#263449] bg-[#111B29]/40">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase mb-3">
          Experience
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
          Where I&apos;m Growing
        </h2>

        <div className="mt-10 relative pl-8 border-l border-[#263449]">
          <span
            aria-hidden="true"
            className="absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full bg-[#55D6BE] ring-4 ring-[#0A0F18]"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="p-6 sm:p-8 rounded-2xl bg-[#131F30] border border-[#263449]"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#55D6BE] uppercase">
                  <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{currentRole.company}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F7FB]">
                  {currentRole.position}
                </h3>
              </div>
              <span className="px-3 py-1 rounded-md text-xs font-mono bg-[#0A0F18] text-[#9AA9BA] border border-[#263449]">
                {currentRole.period}
              </span>
            </div>

            <p className="mt-4 text-sm sm:text-base text-[#9AA9BA] leading-relaxed max-w-3xl">
              {currentRole.description}
            </p>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-[#263449]">
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA9BA] mb-3">
                  Responsibilities &amp; Learning
                </h4>
                <ul className="space-y-2 text-sm text-[#9AA9BA]">
                  {currentRole.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#55D6BE] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA9BA] mb-3">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentRole.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md text-xs font-mono bg-[#173D3A]/60 text-[#55D6BE] border border-[#55D6BE]/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
