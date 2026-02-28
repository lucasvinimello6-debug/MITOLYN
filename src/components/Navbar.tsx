
import { AFFILIATE_LINK } from '../constants';

export default function Navbar() {
  // Navigation bar is fixed white, so no scrolling state is needed at this time.

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white shadow-md`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src="/logo-mitolyn.png"
            alt="Mitolyn Logo"
            className="h-8 md:h-10 w-auto object-contain mix-blend-multiply"
            style={{ clipPath: 'inset(2px)', filter: 'contrast(1.15) saturate(1.1)' }}
          />
        </div>

        {/* CTA */}
        <a
          href={AFFILIATE_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-cta px-5 py-2 rounded-full text-sm md:text-base shadow-md"
        >
          GET INSTANT ACCESS
        </a>
      </div>
    </nav>
  );
}
