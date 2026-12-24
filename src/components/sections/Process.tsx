import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';

export function Process() {
  const { t } = useLanguage();

  const steps = [
    { title: t.process.step1Title, description: t.process.step1Desc },
    { title: t.process.step2Title, description: t.process.step2Desc },
    { title: t.process.step3Title, description: t.process.step3Desc },
    { title: t.process.step4Title, description: t.process.step4Desc },
  ];

  return (
    <section id="process" className="py-16 lg:py-24 bg-void relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <AnimatedSection delay={0}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 lg:gap-8 mb-6 lg:mb-10">
            <h2 className="section-title title-lg">{t.process.headline1}</h2>
            <p className="text-stone-400 text-[16px] leading-[1.5]">{t.process.deploymentLabel}</p>
          </div>
        </AnimatedSection>

        <ol className="grid md:grid-cols-2 lg:grid-cols-4 md:gap-x-8 md:gap-y-8">
          {steps.map((step, i) => (
            <li key={step.title}>
              <AnimatedSection delay={i * 0.06}>
                <div className="border-t border-stone-300/15 py-4 lg:pt-5 flex lg:flex-col gap-4 lg:gap-6">
                  <span className="text-gold-500 text-[16px] font-medium tabular-nums w-4 flex-shrink-0">{i + 1}</span>
                  <div>
                    <h3 className="text-stone-100 font-medium text-[17px] leading-snug mb-1">{step.title}</h3>
                    <p className="text-stone-400 text-[16px] leading-[1.5]">{step.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
