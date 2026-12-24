import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useLanguage } from '../../i18n/LanguageContext';

export function Founder() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="founder"
      ref={sectionRef}
      className="py-32 lg:py-44 bg-stone-950 relative overflow-hidden"
      aria-labelledby="founder-name"
    >
      {/* Ambient gold gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900/20 to-stone-950 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] rounded-full bg-gold-500/[0.025] blur-[120px] -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-24 items-center">

          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-end "
          >
            <div className="relative w-full lg:w-auto">

              <motion.div style={{ y: imgY }} className="relative">
                {/* Gold frame */}
                <div className="relative p-[1px] rounded-2xl bg-gradient-to-br from-gold-500/40 via-gold-500/10 to-gold-500/30">
                  {/* Portrait image */}
                  <div className="relative overflow-hidden rounded-2xl w-full aspect-[4/5] lg:w-[380px]">
                    <img
                      src="/images/founder/WhatsApp_Image_2026-07-12_at_12.32.55.jpeg"
                      alt={t.founder.imageAlt}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                    />
                    {/* Soft gradient overlay at bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />

                  </div>
                </div>

              </motion.div>
            </div>
          </motion.div>

          {/* Copy */}
          <div className="text-start">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="section-label mb-3"
            >
              {t.founder.eyebrow}
            </motion.p>

            <motion.h2
              id="founder-name"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="section-title title-lg mb-1"
            >
              {t.founder.name}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.14 }}
              className="text-stone-400 text-[16px] mb-5 lg:mb-8"
            >
              {t.founder.role}
            </motion.p>

            {/* Single premium paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-stone-200 leading-[1.55] lg:mb-10 max-w-md"
              style={{ fontSize: 'clamp(1.125rem, 1.5vw, 1.3rem)' }}
            >
              {t.founder.description}
            </motion.p>

            {/* CTA */}
            <motion.button
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.34 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={scrollToContact}
              className="hidden lg:inline-flex btn-primary group"
            >
              {t.founder.cta}
              <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300 flip-rtl" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
