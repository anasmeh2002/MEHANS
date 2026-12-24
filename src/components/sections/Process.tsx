import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Phone, PencilRuler, Hammer, Rocket } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';

const icons = [Phone, PencilRuler, Hammer, Rocket];

export function Process() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const lineH = useTransform(scrollYProgress, [0.08, 0.88], ['0%', '100%']);

  const steps = [
    { number: '01', title: t.process.step1Title, description: t.process.step1Desc },
    { number: '02', title: t.process.step2Title, description: t.process.step2Desc },
    { number: '03', title: t.process.step3Title, description: t.process.step3Desc },
    { number: '04', title: t.process.step4Title, description: t.process.step4Desc },
  ];

  return (
    <section id="process" ref={sectionRef} className="py-36 lg:py-44 bg-stone-950 relative overflow-hidden">
      <div className="absolute inset-0 circuit-bg opacity-40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="mb-8 lg:mb-16">
          <div>
            <AnimatedSection delay={0}>
              <div className="mb-4">
                <span className="section-label">{t.nav.process}</span>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.08}>
              <h2 className="section-title title-lg">
                {t.process.headline1}<br />
                <span className="text-stone-400">{t.process.headline2}</span>
              </h2>
            </AnimatedSection>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-28 items-start">

          {/* Left: image block */}
          <AnimatedSection delay={0.1} direction="right">
            <div className="relative overflow-hidden rounded-lg">
              <div className="aspect-[16/10] lg:aspect-[4/3] overflow-hidden">
                <img
                  src="/assets/images/process/process-1200.webp"
                  alt="MEHANS AI deployment process"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-transparent" />
              </div>


              <div className="absolute bottom-5 start-5 md:bottom-8 md:start-8">
                <div className="">
                  <div className="font-display text-[2rem] md:text-[2.75rem] text-stone-100 leading-none">{t.process.deploymentValue}</div>
                  <div className="text-stone-300 text-[15px] mt-1.5">{t.process.deploymentLabel}</div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: timeline */}
          <div className="relative">
            {/* Animated connector line - hidden on mobile */}
            <div className="hidden md:block absolute start-[22px] top-6 bottom-12 w-px bg-stone-800/50">
              <motion.div style={{ height: lineH }} className="w-full bg-gradient-to-b from-gold-500 to-gold-500/20 origin-top" />
            </div>

            <div className="flex flex-col">
              {steps.map((step, i) => {
                const Icon = icons[i];
                return (
                  <AnimatedSection key={step.number} delay={i * 0.08}>
                    <motion.div
                      whileHover={{ x: 6 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="group relative flex gap-4 md:gap-7 pb-7 md:pb-12 cursor-default"
                    >
                      {/* Circle node - larger on mobile */}
                      <div className="flex-shrink-0 w-11 h-11 border border-gold-500/25 bg-stone-950 flex items-center justify-center z-10 relative transition-all duration-400 rounded-sm">
                        <Icon size={18} className="md:hidden text-gold-500 transition-colors duration-300" strokeWidth={1.5} />
                        <Icon size={15} className="hidden md:block text-gold-500 transition-colors duration-300" strokeWidth={1.5} />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="mb-1">
                          <h3 className="text-stone-100 font-medium text-[18px] group-hover:text-stone-100 transition-colors duration-300">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-stone-400 text-[16px] leading-[1.5]">{step.description}</p>
                      </div>
                    </motion.div>
                  </AnimatedSection>
                );
              })}
            </div>

            <AnimatedSection delay={0.55}>
              <div className="hidden md:block ps-[72px]">
                <button
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-primary group w-full md:w-auto"
                  aria-label={t.process.cta}
                >
                  {t.process.cta}
                  <ArrowRight size={17} className="flip-rtl" aria-hidden="true" />
                </button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
