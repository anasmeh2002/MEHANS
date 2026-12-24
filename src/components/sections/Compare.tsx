import { Check, X } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';
import { SectionHeader } from '../ui/SectionHeader';

export function Compare() {
  const { t } = useLanguage();
  const c = t.compare;
  const rows = [
    [c.row1, c.row1Without, c.row1With],
    [c.row2, c.row2Without, c.row2With],
    [c.row3, c.row3Without, c.row3With],
    [c.row4, c.row4Without, c.row4With],
    [c.row5, c.row5Without, c.row5With],
  ];

  return (
    <section id="compare" className="py-28 lg:py-36 bg-charcoal relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <SectionHeader label={c.label} title={c.title} titleClassName="text-[clamp(2rem,4vw,3.25rem)]" />

        <AnimatedSection>
          <div className="hidden md:grid grid-cols-[1fr_1.2fr_1.2fr] gap-x-8 px-6 pb-4 text-[13px] font-semibold">
            <span />
            <span className="text-stone-400">{c.without}</span>
            <span className="text-gold-500">{c.with}</span>
          </div>
          <div className="flex flex-col gap-3 md:gap-0 md:border md:border-stone-700/60 md:divide-y md:divide-stone-700/60 rounded-sm">
            {rows.map(([name, without, withUs]) => (
              <div
                key={name}
                className="grid md:grid-cols-[1fr_1.2fr_1.2fr] gap-3 md:gap-x-8 p-5 md:px-6 md:py-5 border border-stone-700/60 md:border-0 rounded-sm"
              >
                <h3 className="text-stone-100 text-[16px] font-semibold">{name}</h3>
                <p className="flex items-start gap-2.5 text-stone-400 text-[15px] leading-[1.55]">
                  <X size={17} className="flex-shrink-0 mt-[3px] text-stone-500" aria-hidden="true" />
                  <span><span className="sr-only">{c.without}: </span>{without}</span>
                </p>
                <p className="flex items-start gap-2.5 text-stone-100 text-[15px] leading-[1.55]">
                  <Check size={17} className="flex-shrink-0 mt-[3px] text-gold-500" aria-hidden="true" />
                  <span><span className="sr-only">{c.with}: </span>{withUs}</span>
                </p>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
