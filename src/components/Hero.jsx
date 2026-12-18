import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import ParticleField from './ParticleField';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden py-20 sm:py-28 border-b border-white/5 bg-[#050816]"
    >
      {/* Moving Constellation Particle Background */}
      <ParticleField />

      {/* Subtle Radial Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[520px] rounded-full bg-cyan-500/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'radial-gradient(#9AA9BA 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">
        {/* Top Version / Role Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B1221] border border-cyan-500/25 mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
          <span className="font-mono text-[11px] tracking-[0.16em] text-cyan-300 uppercase">
            INTELLIGENT SYSTEMS PORTFOLIO // AI/ML
          </span>
        </motion.div>

        {/* Centered Circular Portrait with Glowing Ring & ACTIVE Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.5 },
            scale: { duration: 0.5 },
            y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative mb-9"
        >
          <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full p-1.5 bg-gradient-to-tr from-cyan-400 via-blue-500 to-violet-500 shadow-[0_0_55px_rgba(34,211,238,0.3)]">
            <div className="w-full h-full rounded-full overflow-hidden bg-[#050816]">
              {!imgError ? (
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.profileImageAlt}
                  width="224"
                  height="224"
                  loading="eager"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-cyan-300">
                  RS
                </div>
              )}
            </div>
          </div>

          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#0B1221] border border-emerald-500/40 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-[10px] tracking-wider text-emerald-300 uppercase">
              ACTIVE
            </span>
          </div>
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="text-base sm:text-lg text-[#9AA9BA] mb-3"
        >
          👋 Hello, I&apos;m <strong className="text-[#F4F7FB] font-semibold">{PERSONAL_INFO.fullName}</strong>
        </motion.p>

        {/* Main Gradient Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="font-display text-4xl sm:text-6xl lg:text-[4rem] font-bold tracking-tight text-[#F4F7FB] leading-[1.1] max-w-4xl"
        >
          AI/ML Engineer &amp;{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400">
            AI-Powered Developer
          </span>
        </motion.h1>

        {/* Subtitle with Monospace Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm sm:text-base text-[#9AA9BA]"
        >
          <span>Currently {PERSONAL_INFO.currentRole.position} at {PERSONAL_INFO.currentRole.company}</span>
          <span className="px-3 py-1 rounded-md bg-[#0B1221] border border-white/10 font-mono text-xs text-cyan-300">
            IFET ECE &apos;29
          </span>
        </motion.div>

        {/* 3 Centered Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-[#050816] font-semibold text-sm shadow-[0_0_25px_rgba(34,211,238,0.3)] hover:opacity-95 transition-opacity"
          >
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href={PERSONAL_INFO.resumeUrl}
            download="Rajesh-S-Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1221] text-[#F4F7FB] border border-white/15 hover:border-cyan-400/50 font-semibold text-sm transition-colors"
          >
            <Download className="w-4 h-4 text-cyan-400" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B1221]/60 text-cyan-300 border border-cyan-500/25 hover:border-cyan-400/60 font-semibold text-sm transition-colors"
          >
            <Mail className="w-4 h-4" aria-hidden="true" />
            <span>Contact Me</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
