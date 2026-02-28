import { Star, Quote } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Testimonial {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  quote: string;
  result: string;
}

const testimonials: Testimonial[] = [
  {
    name: 'Sarah M.',
    location: 'Austin, TX',
    avatar: 'https://i.postimg.cc/05L9Z0Dv/Mitolyn_Site_Oficial_(2).png',
    rating: 5,
    quote:
      "I've tried everything over the years but Mitolyn was different. Within the first month, my energy was through the roof and the weight started melting off. I've lost 23 lbs and I feel like myself again!",
    result: '–23 lbs in 90 days',
  },
  {
    name: 'Jennifer K.',
    location: 'Denver, CO',
    avatar: 'https://i.postimg.cc/0yvP15VZ/Mitolyn_Site_Oficial.png',
    rating: 5,
    quote:
      "As a busy mom of three, I had zero energy. Mitolyn gave me the boost I needed. I sleep better, think clearer, and I'm back to my pre-baby weight. This product is truly life-changing!",
    result: '–18 lbs in 60 days',
  },
  {
    name: 'Mike D.',
    location: 'Chicago, IL',
    avatar: 'https://i.postimg.cc/mgSRLxqR/Mitolyn_Site_Oficial_(3).png',
    rating: 5,
    quote:
      "I was skeptical at first, but after seeing my wife's results I decided to try it. Best decision I've made. My metabolism feels like it did in my 20s. Down 31 lbs and my doctor is impressed!",
    result: '–31 lbs in 4 months',
  },
];

const delays = ['scroll-animate-delay-1', 'scroll-animate-delay-2', 'scroll-animate-delay-3'];

export default function TestimonialsSection() {
  const ref = useScrollAnimation();

  return (
    <section className="py-20 bg-surface" ref={ref}>
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <span className="inline-block text-primary font-body font-semibold text-sm uppercase tracking-widest mb-3">
            Real People, Real Results
          </span>
          <h2 className="font-display text-5xl sm:text-6xl text-ink mb-4">
            WHAT OUR CUSTOMERS SAY
          </h2>
          <div className="flex items-center justify-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-accent text-accent" />
            ))}
            <span className="text-muted font-body text-sm ml-1">
              Rated 4.9/5 from 12,400+ reviews
            </span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map(({ name, location, avatar, rating, quote, result }, i) => (
            <div
              key={name}
              className={`scroll-animate ${delays[i]} bg-white border border-edge rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col`}
            >
              <Quote className="w-8 h-8 text-primary/15 mb-4" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-ink/80 font-body leading-relaxed flex-1 mb-5 text-[15px]">
                &ldquo;{quote}&rdquo;
              </p>

              {/* Result badge */}
              <span className="inline-flex self-start items-center gap-1.5 bg-primary-light border border-edge text-primary text-sm font-body font-semibold px-3 py-1 rounded-full mb-5">
                ✓ {result}
              </span>

              {/* Avatar + name */}
              <div className="flex items-center gap-3 pt-4 border-t border-edge">
                <img
                  src={avatar}
                  alt={`${name} customer photo`}
                  className="w-11 h-11 rounded-full object-cover mix-blend-multiply scale-[1.15]"
                />
                <div>
                  <p className="font-display text-lg text-ink tracking-wide">{name}</p>
                  <p className="text-muted text-sm font-body">{location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
