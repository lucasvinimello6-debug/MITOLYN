import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'What is Mitolyn and how does it work?',
    answer:
      "Mitolyn is a premium natural supplement designed to support healthy weight management by targeting mitochondrial health. Mitochondria are your cells' energy factories — when they're healthy, your metabolism runs efficiently, making it easier to maintain a healthy weight. Mitolyn's unique blend of 6 exotic nutrients boosts mitochondrial function, leading to increased energy and natural weight-loss support.",
  },
  {
    question: 'Is Mitolyn safe to take?',
    answer:
      'Yes. Mitolyn is manufactured in an FDA-registered, GMP-certified facility in the USA. Each capsule is 100% plant-based, soy-free, dairy-free, and non-GMO. It is formulated by a team of medical professionals and tested for purity and potency by independent third-party labs. We recommend consulting your physician before starting any new supplement regimen.',
  },
  {
    question: 'How long until I see results?',
    answer:
      "Results vary from person to person. Many customers report noticing increased energy within the first week. Most significant weight-loss results are typically seen after 3–6 months of consistent use. For best results, we recommend taking Mitolyn daily as part of a balanced lifestyle. That's why we offer 3 and 6-bottle packages at a discount.",
  },
  {
    question: "What if it doesn't work for me?",
    answer:
      'We stand behind Mitolyn with a 60-Day, 100% Money Back Guarantee. If you are not completely satisfied with your results for any reason within 60 days of purchase, simply contact our support team for a full refund — no questions asked. Your investment is completely protected.',
  },
  {
    question: 'How do I order Mitolyn?',
    answer:
      "Ordering is simple! Click any 'Get Instant Access' button on this page to visit the official Mitolyn website. Choose your package, complete your secure checkout, and your order ships directly to your door. Stock is limited, so we recommend ordering today to lock in the best available price.",
  },
];

const delays = ['scroll-animate-delay-1','scroll-animate-delay-2','scroll-animate-delay-3','scroll-animate-delay-4','scroll-animate-delay-5'];

export default function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null);
  const ref = useScrollAnimation();

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-3xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14 scroll-animate">
          <span className="inline-block text-primary font-body font-semibold text-sm uppercase tracking-widest mb-3">
            Got Questions?
          </span>
          <h2 className="font-display text-5xl sm:text-6xl text-ink">
            FREQUENTLY ASKED QUESTIONS
          </h2>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqItems.map(({ question, answer }, i) => {
            const isOpen = openId === i;
            return (
              <div
                key={question}
                className={`scroll-animate ${delays[i]} border rounded-2xl overflow-hidden transition-colors duration-300 ${
                  isOpen ? 'border-primary/25 bg-primary-light' : 'border-edge bg-white'
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                >
                  <span
                    className={`font-body font-semibold text-base pr-4 transition-colors duration-300 ${
                      isOpen ? 'text-primary' : 'text-ink'
                    }`}
                  >
                    {question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-primary transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <p className="px-6 pb-6 text-muted font-body leading-relaxed">{answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
