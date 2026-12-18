import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES } from '../data/portfolio';
import { useSEO } from '../utils/seo';

const QA_ITEMS = [
  {
    q: 'Who is Rajesh S?',
    a: 'Rajesh S (also known as Rajesh S Developer) is an AI/ML Engineer and AI-powered developer pursuing B.E. Electronics and Communication Engineering at IFET College of Engineering (Expected Graduation: 2029) and working as an AI/ML Intern at Airkrit India.',
  },
  {
    q: 'What does Rajesh S do?',
    a: 'Rajesh S builds AI-powered software applications, full-stack web platforms, and intelligent browser automation workflows using Python, React, JavaScript, and modern AI APIs.',
  },
  {
    q: 'What is Rajesh S studying?',
    a: 'Rajesh S is pursuing a Bachelor of Engineering (B.E.) in Electronics and Communication Engineering at IFET College of Engineering, with an expected graduation year of 2029.',
  },
  {
    q: "What are Rajesh S's technical skills?",
    a: SKILL_CATEGORIES.map((c) => `${c.category}: ${c.skills.join(', ')}`).join(' | '),
  },
  {
    q: 'What AI and software projects has Rajesh S developed?',
    a: PROJECTS.map((p) => `${p.name} — ${p.shortDescription}`).join(' '),
  },
  {
    q: "Where can people find Rajesh S's portfolio and GitHub?",
    a: `Official portfolio: https://rajeshatdev.vercel.app/ | GitHub: ${PERSONAL_INFO.social.github} | LinkedIn: ${PERSONAL_INFO.social.linkedin}`,
  },
];

export default function AIProfilePage() {
  useSEO({
    title: 'AI Profile — Rajesh S | AI/ML Engineer & AI Developer',
    description:
      'Structured factual profile of Rajesh S (Rajesh S Developer): AI/ML Engineer, B.E. ECE student at IFET College of Engineering, AI/ML Intern at Airkrit India, skills, and projects.',
    path: '/ai-profile',
  });

  return (
    <main className="py-16 sm:py-24 bg-[#0A0F18]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-mono text-[#9AA9BA] hover:text-[#55D6BE] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <header className="space-y-3 pb-6 border-b border-[#263449]">
          <p className="font-mono text-xs tracking-widest text-[#55D6BE] uppercase">
            Structured Identity
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
            Rajesh S — AI/ML Engineer &amp; AI-Powered Developer
          </h1>
          <p className="text-base text-[#9AA9BA]">
            {PERSONAL_INFO.tagline}
          </p>
        </header>

        <div className="space-y-6">
          {QA_ITEMS.map((item) => (
            <section
              key={item.q}
              className="p-6 rounded-2xl bg-[#131F30] border border-[#263449] space-y-2"
            >
              <h2 className="font-display text-lg font-semibold text-[#F4F7FB]">
                {item.q}
              </h2>
              <p className="text-sm sm:text-base text-[#9AA9BA] leading-relaxed">
                {item.a}
              </p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
