import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 sm:py-24 border-b border-[#263449] bg-[#111B29]/40">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase mb-3">
          Certifications
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
          Learning &amp; Certifications
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={`${cert.issuer}-${cert.title}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="p-6 rounded-2xl bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <Award className="w-5 h-5 text-[#55D6BE]" aria-hidden="true" />
                  <span className="text-xs font-mono text-[#9AA9BA]">{cert.issuer}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#F4F7FB]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-mono text-[#9AA9BA]">
                  Issued: {cert.issueDate}
                </p>
              </div>

              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#55D6BE] hover:underline"
                >
                  <span>View Credential</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
