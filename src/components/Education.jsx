import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Education() {
  const { education } = PERSONAL_INFO;

  return (
    <section id="education" className="py-20 sm:py-24 border-b border-[#263449] bg-[#0A0F18]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase mb-3">
          Education
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
          Academic Foundation
        </h2>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45 }}
          className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#131F30] border border-[#263449] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-xl bg-[#0A0F18] border border-[#263449] text-[#55D6BE] shrink-0">
              <GraduationCap className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F4F7FB]">
                {education.degree}
              </h3>
              <p className="mt-1 text-base text-[#9AA9BA]">{education.institution}</p>
            </div>
          </div>

          <div className="sm:text-right shrink-0">
            <span className="inline-block px-3.5 py-1.5 rounded-md text-xs font-mono bg-[#173D3A]/60 text-[#55D6BE] border border-[#55D6BE]/25">
              Expected Graduation: {education.expectedGraduation}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
