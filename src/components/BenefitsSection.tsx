import { Zap, Flame, Activity, Brain, ShieldCheck, Heart } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Benefit {
  Icon: LucideIcon;
  title: string;
  description: string;
}

const benefits: Benefit[] = [
  {
    Icon: Zap,
    title: 'Mitochondrial Support',
    description:
      "Optimizes ATP (adenosine triphosphate) production, the pure energy molecule your body uses for everything from heartbeats to thinking.",
  },
  {
    Icon: ShieldCheck,
    title: 'Antioxidant Action',
    description:
      'Fights free radicals within cells and protects mitochondrial DNA against oxidative stress, helping prevent early tissue wear.',
  },
  {
    Icon: Flame,
    title: 'Reduces Fatigue',
    description:
      'Decreases excessive daytime tiredness and mental exhaustion by acting directly on your foundational cellular energy production.',
  },
  {
    Icon: Heart,
    title: 'Muscle Recovery',
    description:
      'Aids in faster and more efficient muscle recovery after physical activities, supporting a healthy, pain-free active lifestyle.',
  },
  {
    Icon: Brain,
    title: 'Cognitive Performance',
    description:
      'Experience sharper focus, improved memory, and enhanced mental clarity fueled directly by optimized brain cellular energy.',
  },
  {
    Icon: Activity,
    title: 'Healthy Longevity',
    description:
      'Provides a metabolic boost ideal for high-performance athletes, those on restrictive diets, or anyone seeking long-term vitality.',
  },
];

const delays = ['scroll-animate-delay-1', 'scroll-animate-delay-2', 'scroll-animate-delay-3', 'scroll-animate-delay-4', 'scroll-animate-delay-5', 'scroll-animate-delay-6'];

export default function BenefitsSection() {
  const ref = useScrollAnimation();

  return (
    <section className="py-20 bg-white dot-pattern" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <span className="inline-block text-primary-mid font-body font-semibold text-sm uppercase tracking-widest mb-3">
            Why Mitolyn Works
          </span>
          <h2 className="font-display text-5xl sm:text-6xl text-ink mb-4">SIX POWERFUL BENEFITS</h2>
          <p className="text-muted font-body text-lg max-w-xl mx-auto">
            One formula, six life-changing benefits — backed by nature, supported by science.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map(({ Icon, title, description }, i) => (
            <div
              key={title}
              className={`scroll-animate ${delays[i]} group p-7 bg-white border border-edge rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-default`}
            >
              <div className="w-14 h-14 bg-primary-light rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display text-2xl text-ink tracking-wide mb-2">{title}</h3>
              <p className="text-muted font-body leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
