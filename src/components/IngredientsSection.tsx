import { CircleCheck } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { AFFILIATE_LINK } from '../constants';
import UrgencyBadge from './UrgencyBadge';

const ingredients = [
  { name: 'Coenzyme Q10 (CoQ10)', benefit: 'Essential for the electron transport chain and overall mitochondrial function' },
  { name: 'PQQ (Pyrroloquinoline)', benefit: 'Promotes the formation of new mitochondria (mitochondrial biogenesis)' },
  { name: 'L-Carnitine', benefit: 'Crucial for transporting fat into the cells to be burned as pure energy' },
  { name: 'Magnesium', benefit: 'Fundamental mineral involved in hundreds of energetic enzymatic reactions' },
];

export default function IngredientsSection() {
  const ref = useScrollAnimation();

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* Image column */}
          <div className="scroll-animate relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://i.postimg.cc/m2mYxKrw/Gemini-Generated-Image-6uq9kn6uq9kn6uq9.png"
                alt="Natural Mitolyn ingredients illustration"
                className="w-full h-80 lg:h-[500px] object-cover"
              />
            </div>

            {/* Floating info badge */}
            <div className="absolute -bottom-5 -right-2 md:-right-6 bg-white border border-edge shadow-xl rounded-2xl px-5 py-3 flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-light rounded-xl flex items-center justify-center">
                <CircleCheck className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-display text-primary text-lg tracking-wide leading-tight">4 ESSENTIAL NUTRIENTS</p>
                <p className="text-muted text-xs font-body">Clinically researched blend</p>
              </div>
            </div>
          </div>

          {/* Content column */}
          <div className="scroll-animate scroll-animate-delay-2 pt-4">
            <span className="inline-block text-primary-mid font-body font-semibold text-sm uppercase tracking-widest mb-4">
              Nature&apos;s Best
            </span>
            <h2 className="font-display text-5xl sm:text-6xl text-ink mb-5">
              NATURAL INGREDIENTS YOU CAN TRUST
            </h2>
            <p className="text-muted font-body text-lg leading-relaxed mb-8">
              Mitolyn combines 4 essential, clinically researched nutrients — carefully
              selected to support your mitochondria, combat oxidative stress, and unlock your body&apos;s optimal energy levels.
            </p>

            <ul className="space-y-4 mb-10">
              {ingredients.map(({ name, benefit }) => (
                <li key={name} className="flex items-start gap-3">
                  <CircleCheck className="w-5 h-5 text-primary-mid mt-0.5 shrink-0" />
                  <p className="font-body text-ink">
                    <span className="font-semibold">{name}</span>
                    {' '}—{' '}
                    <span className="text-muted">{benefit}</span>
                  </p>
                </li>
              ))}
            </ul>

            <div className="flex flex-col items-center sm:items-start lg:items-center xl:items-start w-max">
              <a
                href={AFFILIATE_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cta px-8 py-4 rounded-full text-xl shadow-lg mb-2"
              >
                TRY MITOLYN TODAY →
              </a>
              <UrgencyBadge theme="light" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
