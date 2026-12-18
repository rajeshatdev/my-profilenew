import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '../utils/seo';

export default function NotFoundPage() {
  useSEO({
    title: 'Page Not Found | Rajesh S',
    description: 'The requested page could not be found on Rajesh S portfolio.',
    path: '/404',
  });

  return (
    <main className="py-28 sm:py-36 text-center px-4">
      <p className="font-mono text-xs tracking-widest text-[#55D6BE] uppercase">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold text-[#F4F7FB]">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-[#9AA9BA] max-w-md mx-auto">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#55D6BE] text-[#0A0F18] font-semibold text-sm hover:bg-[#55D6BE]/90 transition-all"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Return Home</span>
        </Link>
      </div>
    </main>
  );
}
