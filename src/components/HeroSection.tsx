import { Star, Shield, Leaf, Award } from 'lucide-react';
import { AFFILIATE_LINK } from '../constants';
import UrgencyBadge from './UrgencyBadge';

const trustBadges = [
  { Icon: Shield, label: '60-Day Guarantee' },
  { Icon: Leaf, label: '100% Natural' },
  { Icon: Award, label: 'Made in USA' },
] as const;

export default function HeroSection() {
  return (
    <section className="hero-bg min-h-screen flex flex-col items-center justify-center text-center px-4 relative">
      <div className="relative z-10 max-w-5xl mx-auto pt-28 pb-20">

        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/25 text-white px-5 py-2 rounded-full text-sm font-body mb-8 shadow-sm">
          <Star className="w-4 h-4 fill-accent text-accent" />
          Trusted by 100,000+ Customers Worldwide
        </div>

        {/* Headline */}
        <h1 className="font-display text-white leading-none mb-6 text-[clamp(3rem,10vw,7rem)] drop-shadow-lg">
          UNLOCK YOUR{' '}
          <span className="text-accent">NATURAL ENERGY</span>
          <br />
          &amp; ACHIEVE YOUR DREAM BODY
        </h1>

        {/* Subheadline */}
        <p className="text-white/85 text-lg sm:text-xl max-w-2xl mx-auto mb-10 font-body leading-relaxed">
          Discover what thousands have already found — a smarter, natural way to support
          healthy weight management and feel amazing every single day.
        </p>

        {/* Primary CTA */}
        <div className="flex flex-col items-center">
          <a
            href={AFFILIATE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta px-12 py-5 rounded-full text-2xl shadow-xl mb-3"
          >
            GET INSTANT ACCESS →
          </a>
          <UrgencyBadge />
        </div>

        {/* Risk copy */}
        <p className="text-white/65 text-sm font-body mb-10">
          🔒 60-Day Money Back Guarantee &middot; No Risk, No Questions Asked
        </p>

        {/* Star rating row */}
        <div className="flex items-center justify-center gap-1 mb-10">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-accent text-accent" />
          ))}
          <span className="text-white/90 text-sm ml-2 font-body">
            4.9 / 5 &nbsp;&middot;&nbsp; 12,400+ Reviews
          </span>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {trustBadges.map(({ Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm px-4 py-2 rounded-full font-body"
            >
              <Icon className="w-4 h-4 text-accent" />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 float-anim">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-2.5 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
