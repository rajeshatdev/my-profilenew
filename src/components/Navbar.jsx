import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Code2 } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolio';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'education', 'contact'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveHash(`#${id}`);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    setIsOpen(false);
    if (href.startsWith('/#')) {
      e.preventDefault();
      const targetId = href.replace('/#', '');
      setActiveHash(`#${targetId}`);
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#050816]/75 backdrop-blur-md border-b border-white/5">
      <nav
        aria-label="Primary Navigation"
        className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Left: Avatar + Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-display text-base font-bold tracking-wider text-[#F4F7FB] hover:text-cyan-300 transition-colors"
        >
          <img
            src={PERSONAL_INFO.profileImage}
            alt={PERSONAL_INFO.fullName}
            className="w-7 h-7 rounded-full object-cover border border-cyan-400/50"
          />
          <span>RAJESH.</span>
        </Link>

        {/* Center: Floating Pill Nav */}
        <div className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#0B1221]/90 border border-white/10">
          {NAV_LINKS.map((item) => {
            const isActive = location.pathname === '/' && activeHash === item.href.replace('/', '');
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-blue-500/20 text-cyan-300 border border-cyan-400/30'
                    : 'text-[#9AA9BA] hover:text-[#F4F7FB]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Right: Pill CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B1221] border border-white/15 hover:border-cyan-400/50 text-xs font-semibold text-[#F4F7FB] transition-colors"
          >
            <Code2 className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
            <span>Connect AI</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden p-2 rounded-lg text-[#9AA9BA] hover:text-[#F4F7FB] hover:bg-[#131F30] border border-white/10"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden bg-[#0B1221] border-b border-white/10 px-5 py-4 space-y-1.5">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#9AA9BA] hover:text-cyan-300 hover:bg-white/5 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
