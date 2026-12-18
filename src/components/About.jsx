import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Brain, Cpu, Sparkles } from 'lucide-react';

const FOCUS_AREAS = [
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description:
      'Exploring supervised and unsupervised learning, data analysis, and predictive modeling with Python.',
  },
  {
    icon: Sparkles,
    title: 'Generative AI & Intelligent Automation',
    description:
      'Building LLM-powered workflows, AI agents, and browser automation systems that solve practical problems.',
  },
  {
    icon: Cpu,
    title: 'Software & Embedded Systems',
    description:
      'Combining full-stack web engineering with my Electronics and Communication Engineering foundation.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 border-b border-[#263449] bg-[#0A0F18]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Biography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase">
              About Me
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB] leading-tight">
              Beyond Code.
              <br />
              Into Intelligence.
            </h2>
            <p className="text-base text-[#9AA9BA] leading-relaxed">
              I am <strong className="text-[#F4F7FB] font-medium">Rajesh S</strong>, a B.E.
              Electronics and Communication Engineering student at{' '}
              <strong className="text-[#F4F7FB] font-medium">IFET College of Engineering</strong>{' '}
              (Expected Graduation: 2029) and an AI/ML Intern at{' '}
              <strong className="text-[#F4F7FB] font-medium">Airkrit India</strong>.
            </p>
            <p className="text-base text-[#9AA9BA] leading-relaxed">
              My work sits at the intersection of artificial intelligence, modern web
              engineering, and intelligent automation. I focus on building clean, practical
              software systems that turn emerging AI capabilities into usable tools.
            </p>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#55D6BE] hover:underline"
              >
                <span>Read full profile &amp; biography</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Three Visual Focus Areas */}
          <div className="lg:col-span-6 divide-y divide-[#263449] border-t border-b border-[#263449]">
            {FOCUS_AREAS.map((area, idx) => {
              const Icon = area.icon;
              return (
                <motion.div
                  key={area.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="py-6 flex items-start gap-4"
                >
                  <div className="p-2.5 rounded-lg bg-[#131F30] border border-[#263449] text-[#55D6BE] shrink-0 mt-0.5">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F4F7FB]">
                      {area.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#9AA9BA] leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
