import { ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { Link } from 'react-router-dom';
import { PERSONAL_INFO } from '../data/portfolio';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0F18] border-t border-[#263449] py-12">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-[0.12em] text-[#F4F7FB]"
            >
              {PERSONAL_INFO.brandName}
            </Link>
            <p className="mt-2 text-sm text-[#9AA9BA] max-w-md">
              {PERSONAL_INFO.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#9AA9BA]">
            <Link to="/about" className="hover:text-[#55D6BE] transition-colors">
              About
            </Link>
            <a href="/#projects" className="hover:text-[#55D6BE] transition-colors">
              Projects
            </a>
            <a href="/#contact" className="hover:text-[#55D6BE] transition-colors">
              Contact
            </a>
            <a
              href={PERSONAL_INFO.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="hover:text-[#55D6BE] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#55D6BE] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#131F30] border border-[#263449] text-xs font-mono text-[#9AA9BA] hover:text-[#55D6BE] hover:border-[#55D6BE]/50 transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#263449] text-xs text-[#9AA9BA]">
          © 2026 {PERSONAL_INFO.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
