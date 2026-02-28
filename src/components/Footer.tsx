import { AFFILIATE_LINK } from '../constants';

export default function Footer() {
  return (
    <footer className="bg-ink py-14">
      <div className="max-w-3xl mx-auto px-4 text-center">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center">
            <span className="font-display text-white text-base leading-none">M</span>
          </div>
          <span className="font-display text-white text-xl tracking-widest">MITOLYN</span>
        </div>

        {/* Affiliate Disclosure */}
        <p className="text-white/50 text-xs font-body leading-relaxed mb-4 max-w-2xl mx-auto">
          <strong className="text-white/70">Affiliate Disclosure:</strong> This page contains
          affiliate links. We may earn a commission if you purchase through our link at no
          additional cost to you. We only recommend products we genuinely believe in.
        </p>

        {/* FDA Disclaimer */}
        <p className="text-white/35 text-xs font-body leading-relaxed mb-8 max-w-2xl mx-auto">
          * These statements have not been evaluated by the Food and Drug Administration. This
          product is not intended to diagnose, treat, cure, or prevent any disease. Results may
          vary. Individual results are not guaranteed and may vary based on diet and exercise.
        </p>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-white/45 text-xs font-body mb-6">
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/80 transition-colors"
          >
            Official Website
          </a>
          <span className="text-white/20">·</span>
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/80 transition-colors"
          >
            Privacy Policy
          </a>
          <span className="text-white/20">·</span>
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white/80 transition-colors"
          >
            Terms of Service
          </a>
        </div>

        <p className="text-white/25 text-xs font-body">
          &copy; {new Date().getFullYear()} Mitolyn Affiliate Review Page. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
