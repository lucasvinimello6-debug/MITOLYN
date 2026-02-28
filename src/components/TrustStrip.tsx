import { ShieldCheck, Leaf, Users, Award } from 'lucide-react';

const items = [
  { Icon: ShieldCheck, title: '60-Day Money Back', subtitle: 'Zero risk, full refund' },
  { Icon: Leaf,        title: '100% Natural',       subtitle: 'No synthetic fillers'  },
  { Icon: Users,       title: '100,000+ Customers', subtitle: 'And growing every day' },
  { Icon: Award,       title: 'Made in USA',        subtitle: 'FDA-registered facility'},
] as const;

export default function TrustStrip() {
  return (
    <section className="bg-surface border-y border-edge py-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map(({ Icon, title, subtitle }) => (
            <div key={title} className="flex flex-col items-center text-center gap-3">
              <div className="w-14 h-14 bg-white rounded-2xl shadow-sm border border-edge flex items-center justify-center">
                <Icon className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="font-display text-xl text-primary tracking-wide leading-tight">{title}</p>
                <p className="text-muted text-sm font-body mt-0.5">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
