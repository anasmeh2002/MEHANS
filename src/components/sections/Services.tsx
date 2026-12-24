import { motion } from 'framer-motion';
import { LayoutDashboard, KeyRound, Repeat, CalendarCheck, Globe, BookOpen, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';

const items = [
  { key: 'crm', Icon: LayoutDashboard },
  { key: 'portal', Icon: KeyRound },
  { key: 'follow', Icon: Repeat },
  { key: 'booking', Icon: CalendarCheck },
  { key: 'website', Icon: Globe },
  { key: 'brand', Icon: BookOpen },
] as const;

export function Services() {
  const { t } = useLanguage();

  const services = items.map(({ key, Icon }) => ({
    Icon,
    title: t.services[`${key}Title`],
    description: t.services[`${key}Desc`],
  }));

  return (
    <section id="services" className="py-16 lg:py-24 bg-stone-950 relative overflow-hidden">
      {/* Circuit pattern */}
      <div className="absolute inset-0 circuit-bg opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 lg:gap-8 mb-6 lg:mb-10">
          <div>
            <AnimatedSection delay={0.08}>
              <h2 className="section-title title-lg">
                {t.services.headline1}
              </h2>
            </AnimatedSection>
          </div>
          <AnimatedSection delay={0.12}>
            <p className="text-stone-400 text-[16px] leading-[1.5] max-w-sm lg:text-end">
              {t.services.description}
            </p>
          </AnimatedSection>
        </div>

        {/* Service grid - premium cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-300/10 border border-stone-300/10 rounded-lg overflow-hidden">
          {services.map((svc, i) => {
            const { Icon } = svc;
            return (
              <AnimatedSection key={svc.title} delay={i * 0.04}>
                <motion.div
                  whileHover={{
                    backgroundColor: 'rgba(28,25,20,1)'
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative bg-stone-950 p-4 md:p-6 h-full flex gap-4 cursor-default
                    transition-all duration-500 relative overflow-hidden"
                >

                  {/* Icon - larger on mobile */}
                  <div className="flex-shrink-0 pt-0.5">
                    {Icon && (
                      <Icon
                        size={22}
                        strokeWidth={1.5}
                        className="md:hidden text-gold-500 group-hover:text-gold-500 transition-colors duration-500"
                      />
                    )}
                    {Icon && (
                      <Icon
                        size={20}
                        strokeWidth={1.5}
                        className="hidden md:block text-gold-500 transition-colors duration-500"
                      />
                    )}
                  </div>

                  {/* Title + description */}
                  <div className="flex flex-col gap-0.5 md:gap-2 flex-1">
                    <h3 className="text-stone-100 font-medium text-[17px] leading-snug group-hover:text-stone-100 transition-colors duration-300">
                      {svc.title}
                    </h3>
                    <p className="text-stone-400 text-[16px] leading-[1.5] group-hover:text-stone-400 transition-colors duration-400">
                      {svc.description}
                    </p>
                  </div>

                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Anything else: made to measure */}
        <AnimatedSection delay={0.2}>
          <div className="relative overflow-hidden mt-4 rounded-lg border border-stone-300/10 p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="relative">
              <h3 className="text-stone-100 font-medium text-[17px] leading-snug">{t.services.customTitle}</h3>
              <p className="text-stone-400 text-[16px] leading-[1.5] mt-1">{t.services.customDesc}</p>
            </div>
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-ghost flex-shrink-0"
            >
              {t.services.customCta}
              <ArrowRight size={14} className="flip-rtl" aria-hidden="true" />
            </button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
