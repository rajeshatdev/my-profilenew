import { ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolio';

export default function SocialLinks() {
  return (
    <section className="py-20 sm:py-24 border-b border-[#263449] bg-[#0A0F18]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase mb-3">
          Online Profiles
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
          Connect With Me
        </h2>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href={PERSONAL_INFO.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 sm:p-8 rounded-2xl bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/50 transition-all flex items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#0A0F18] border border-[#263449] text-[#55D6BE]">
                <GithubIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F4F7FB] group-hover:text-[#55D6BE] transition-colors">
                  GitHub
                </h3>
                <p className="mt-1 text-sm text-[#9AA9BA]">
                  Explore my code, AI/ML experiments, and software projects.
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-[#9AA9BA] group-hover:text-[#55D6BE] shrink-0 transition-colors"
              aria-hidden="true"
            />
          </a>

          <a
            href={PERSONAL_INFO.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-6 sm:p-8 rounded-2xl bg-[#131F30] border border-[#263449] hover:border-[#55D6BE]/50 transition-all flex items-center justify-between gap-4"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#0A0F18] border border-[#263449] text-[#55D6BE]">
                <LinkedinIcon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-[#F4F7FB] group-hover:text-[#55D6BE] transition-colors">
                  LinkedIn
                </h3>
                <p className="mt-1 text-sm text-[#9AA9BA]">
                  Connect professionally and follow my AI/ML engineering journey.
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="w-5 h-5 text-[#9AA9BA] group-hover:text-[#55D6BE] shrink-0 transition-colors"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
