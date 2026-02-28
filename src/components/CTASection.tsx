import { ShieldCheck, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { AFFILIATE_LINK } from '../constants';
import UrgencyBadge from './UrgencyBadge';

export default function CTASection() {
  const ref = useScrollAnimation();

  return (
    <section className="aurora-bg py-24" ref={ref}>
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <div className="scroll-animate">
          <span className="inline-block text-primary-mid font-body font-semibold text-sm uppercase tracking-widest mb-6">
            Your Journey Starts Now
          </span>

          <h2 className="font-display text-[clamp(3rem,10vw,6rem)] text-white leading-none mb-6">
            READY TO{' '}
            <span className="text-accent">TRANSFORM</span>
            <br />
            YOUR BODY?
          </h2>

          <p className="text-white/80 font-body text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            Join over 100,000 people who&apos;ve already made the change.
            Your best self is waiting.
          </p>

          <div className="flex flex-col items-center">
            <a
              href={AFFILIATE_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-cta inline-flex items-center gap-3 px-12 py-5 rounded-full text-2xl shadow-2xl mb-3"
            >
              CLAIM YOUR DISCOUNT NOW
              <ArrowRight className="w-6 h-6" />
            </a>
            <UrgencyBadge />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-white/60 text-sm font-body">
            <ShieldCheck className="w-4 h-4 text-primary-mid" />
            <span>60-Day Money Back Guarantee</span>
            <span className="text-white/30">·</span>
            <span>Secure Checkout</span>
            <span className="text-white/30">·</span>
            <span>Fast Shipping</span>
          </div>
        </div>
      </div>
    </section>
  );
}
