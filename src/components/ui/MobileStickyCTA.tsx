import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { site } from '../../data/site';

export function MobileStickyCTA() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.querySelector('section:first-of-type');
      const contact = document.querySelector('#contact');

      if (!hero || !contact) return;

      const heroRect = hero.getBoundingClientRect();
      const contactRect = contact.getBoundingClientRect();

      // Show after hero is scrolled past
      const pastHero = heroRect.bottom < 0;

      // Hide when contact form is visible
      const contactInView = contactRect.top < window.innerHeight * 0.7 && contactRect.bottom > 100;

      setIsVisible(pastHero && !contactInView);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mobile-sticky fixed bottom-0 left-0 right-0 z-50 md:hidden"
          style={{
            paddingBottom: 'env(safe-area-inset-bottom, 0px)',
          }}
          role="region"
          aria-label="Quick contact action"
        >
          <div
            className="bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-stone-300/10"
          >

            <div className="flex items-center gap-3 px-4 py-3">
              <a
                href={`tel:${site.phone}`}
                aria-label={t.mobileCta.call}
                className="w-[52px] h-[52px] flex-shrink-0 flex items-center justify-center rounded-sm border border-gold-500/50 text-gold-500 active:scale-[0.97] transition-transform duration-150"
              >
                <Phone size={20} aria-hidden="true" />
              </a>
              <button
                onClick={scrollToContact}
                className="flex-1 flex items-center justify-center gap-2 px-4 bg-[#D9B75E] text-[#0d0b07] text-[16px] font-semibold rounded-sm active:scale-[0.98] transition-transform duration-150 min-h-[52px]"
              >
                <span>{t.mobileCta.button}</span>
                <ArrowRight size={16} className="flip-rtl" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
