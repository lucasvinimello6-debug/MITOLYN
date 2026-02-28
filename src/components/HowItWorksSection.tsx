import { Package, TrendingUp, Trophy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Step {
  number: string;
  Icon: LucideIcon;
  title: string;
  description: string;
}

const steps: Step[] = [
  {
    number: '01',
    Icon: Package,
    title: 'TAKE EARLY',
    description:
      "Take 2 Mitolyn capsules in the morning or early afternoon. Since it actively boosts your energy metabolism, taking it early ensures it won't interfere with your restful sleep.",
  },
  {
    number: '02',
    Icon: TrendingUp,
    title: 'FEEL THE DIFFERENCE',
    description:
      "Whether you suffer from chronic fatigue, are a high-performance athlete, or need a metabolic boost during a diet, you'll soon notice a surge in natural energy.",
  },
  {
    number: '03',
    Icon: Trophy,
    title: 'TRANSFORM YOUR LIFE',
    description:
      "Experience the full transformation — optimized mitochondrial health, faster muscle recovery, and renewed mental clarity for a vibrant, long life.",
  },
];

const delays = ['scroll-animate-delay-1', 'scroll-animate-delay-2', 'scroll-animate-delay-3'];

export default function HowItWorksSection() {
  const ref = useScrollAnimation();

  return (
    <section className="py-20 bg-primary relative overflow-hidden" ref={ref}>
      {/* Subtle white dot texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <span className="inline-block text-primary-mid font-body font-semibold text-sm uppercase tracking-widest mb-3">
            Simple &amp; Effective
          </span>
          <h2 className="font-display text-5xl sm:text-6xl text-white mb-4">
            HOW MITOLYN WORKS
          </h2>
          <p className="text-white/70 font-body text-lg max-w-xl mx-auto">
            Three easy steps to a healthier, more energetic you.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-6">
          {steps.map(({ number, Icon, title, description }, i) => (
            <div
              key={number}
              className={`scroll-animate ${delays[i]} flex flex-col items-center text-center relative`}
            >
              {/* Dashed connector (desktop only) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(50%+44px)] right-[calc(-50%+44px)] h-px border-t-2 border-dashed border-white/20" />
              )}

              {/* Icon circle */}
              <div className="relative w-20 h-20 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center mb-6 backdrop-blur-sm">
                <Icon className="w-8 h-8 text-accent" />
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent flex items-center justify-center font-display text-white text-base leading-none">
                  {i + 1}
                </span>
              </div>

              <h3 className="font-display text-3xl text-white tracking-wide mb-3">{title}</h3>
              <p className="text-white/70 font-body leading-relaxed max-w-xs">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
