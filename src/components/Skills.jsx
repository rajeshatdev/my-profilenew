import { motion } from 'framer-motion';
import { Code2, Brain, Globe, Wrench } from 'lucide-react';

const ECOSYSTEM = [
  {
    category: 'Programming',
    icon: Code2,
    items: ['Python', 'JavaScript', 'C'],
  },
  {
    category: 'AI & ML',
    icon: Brain,
    items: [
      'Machine Learning',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Generative AI',
      'LLM Fundamentals',
    ],
  },
  {
    category: 'Web',
    icon: Globe,
    items: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    category: 'Tools',
    icon: Wrench,
    items: [
      'SQL',
      'Supabase',
      'Git',
      'GitHub',
      'VS Code',
      'Vercel',
      'Google Antigravity',
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 border-b border-[#263449] bg-[#0A0F18]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase mb-3">
          Technology Ecosystem
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
          Technologies I Work With
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {ECOSYSTEM.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="p-6 sm:p-7 rounded-2xl bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/40 transition-colors"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2 rounded-lg bg-[#0A0F18] border border-[#263449] text-[#55D6BE]">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#F4F7FB]">
                    {group.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-1.5 rounded-lg text-sm font-medium bg-[#111B29] text-[#F4F7FB] border border-[#263449] hover:border-[#55D6BE]/50 hover:text-[#55D6BE] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
