import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Briefcase } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/SocialIcons';
import { PERSONAL_INFO } from '../data/portfolio';
import { useSEO } from '../utils/seo';

export default function AboutPage() {
  const [imgError, setImgError] = useState(false);

  useSEO({
    title: 'Rajesh S | AI/ML Engineer & AI-Powered Software Developer',
    description:
      'Learn about Rajesh S, an AI/ML Engineer and AI-powered software developer, B.E. ECE student at IFET College of Engineering and AI/ML Intern at Airkrit India. Explore his projects in artificial intelligence, machine learning, generative AI and intelligent automation.',
    path: '/about-rajesh-s',
    type: 'profile',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      mainEntity: {
        '@type': 'Person',
        name: PERSONAL_INFO.fullName,
        jobTitle: 'AI/ML Engineer',
        description:
          'AI/ML Engineer and AI-powered software developer exploring artificial intelligence, machine learning, generative AI and intelligent automation.',
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: PERSONAL_INFO.education.institution,
        },
        worksFor: {
          '@type': 'Organization',
          name: PERSONAL_INFO.currentRole.company,
        },
        sameAs: [PERSONAL_INFO.social.linkedin, PERSONAL_INFO.social.github],
      },
    },
  });

  return (
    <main className="py-16 sm:py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-mono text-[#9AA9BA] hover:text-[#55D6BE] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-4">
            <div className="rounded-2xl bg-[#131F30] border border-[#263449] p-3">
              {!imgError ? (
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.profileImageAlt}
                  width="320"
                  height="320"
                  onError={() => setImgError(true)}
                  className="w-full aspect-square object-cover rounded-xl"
                />
              ) : (
                <div className="w-full aspect-square rounded-xl bg-[#0B1020] border border-[#1E293B] flex flex-col items-center justify-center p-6 text-center">
                  <span className="font-display text-3xl font-bold text-[#00E5FF]">RS</span>
                  <p className="mt-2 text-sm font-medium text-[#F8FAFC]">
                    {PERSONAL_INFO.fullName}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/50 text-sm text-[#F4F7FB] transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#55D6BE]" aria-hidden="true" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/50 text-sm text-[#F4F7FB] transition-colors"
              >
                <Github className="w-4 h-4 text-[#55D6BE]" aria-hidden="true" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-8 space-y-8">
            <div>
              <p className="font-mono text-xs tracking-widest text-[#55D6BE] uppercase mb-2">
                Profile
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
                {PERSONAL_INFO.fullName}
              </h1>
              <p className="mt-2 text-lg text-[#55D6BE] font-medium">
                {PERSONAL_INFO.title}
              </p>
              <p className="mt-4 text-base text-[#94A3B8] leading-relaxed">
                {PERSONAL_INFO.tagline}
              </p>
            </div>

            <section aria-labelledby="bio-heading" className="space-y-4">
              <h2 id="bio-heading" className="font-display text-xl font-semibold text-[#F8FAFC]">
                Biography
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                I am Rajesh S, an aspiring AI/ML Engineer and AI-powered software developer
                based in India. Currently pursuing my Bachelor of Engineering in Electronics
                and Communication Engineering at IFET College of Engineering (Expected
                Graduation: 2029), I am also gaining practical industry experience as an
                AI/ML Intern at Airkrit India.
              </p>
              <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
                My focus lies in building practical, intelligent software systems by
                combining machine learning, generative AI, and modern web technologies, while
                exploring how AI can power next-generation embedded and automated workflows.
              </p>
            </section>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-[#071426] border border-[#1E293B]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00E5FF] uppercase mb-2">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                  <span>Education</span>
                </div>
                <p className="font-semibold text-[#F8FAFC] text-sm">
                  {PERSONAL_INFO.education.shortDegree}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">
                  {PERSONAL_INFO.education.institution} • Class of{' '}
                  {PERSONAL_INFO.education.expectedGraduation}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#071426] border border-[#1E293B]">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00E5FF] uppercase mb-2">
                  <Briefcase className="w-4 h-4" aria-hidden="true" />
                  <span>Internship</span>
                </div>
                <p className="font-semibold text-[#F8FAFC] text-sm">
                  {PERSONAL_INFO.currentRole.position}
                </p>
                <p className="text-xs text-[#94A3B8] mt-1">
                  {PERSONAL_INFO.currentRole.company}
                </p>
              </div>
            </div>

            <section aria-labelledby="interests-heading">
              <h2
                id="interests-heading"
                className="font-display text-xl font-semibold text-[#F8FAFC] mb-4"
              >
                Technical Interests
              </h2>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_INFO.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#071426] text-[#94A3B8] border border-[#1E293B]"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
