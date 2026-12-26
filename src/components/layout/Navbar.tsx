import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { HOME } from '../../seo/pages';

const links = [
  { labelKey: 'services', href: '#services' },
  { labelKey: 'platform', href: '#workflow' },
  { labelKey: 'process', href: '#process' },
  { labelKey: 'about', href: '#founder' },
];

const languages = [
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
  { code: 'ar', label: 'AR' },
] as const;

export function Navbar({ introDelay = 2.3 }: { introDelay?: number }) {
  const { t, language, setLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 52);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    setActiveHref(href);
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.location.href = HOME[language] + href;
  };

  return (
    <>
      <motion.header
        initial={{ y: -95, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: introDelay, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-600 ${
          scrolled
            ? 'bg-void/95 backdrop-blur-2xl border-b border-white/[0.035] py-4'
            : 'bg-transparent border-b border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-3 lg:gap-6">

          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group flex items-center gap-3.5 flex-shrink-0"
          >
            <img
              src="/logo.png"
              alt="MEHANS"
              width={32}
              height={32}
              className="w-8 h-8 object-contain shrink-0"
            />
            <div>
              <span className="font-display text-[18px] font-medium tracking-[0.2em] text-stone-100 leading-none">
                MEHANS
              </span>
              <div className="text-[8px] font-semibold tracking-[0.3em] uppercase text-gold-500/80 leading-none mt-1 hidden sm:block lg:hidden xl:block">
                {t.loading.tagline}
              </div>
            </div>
          </button>

          {/* Desktop links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 flex-1 justify-center">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => handleNav(l.href)}
                className="relative whitespace-nowrap text-[12px] font-medium tracking-[0.04em] transition-colors duration-350 group"
                style={{ color: activeHref === l.href ? '#C9A84C' : '#a8a29e' }}
              >
                {t.nav[l.labelKey as keyof typeof t.nav] || l.labelKey}
                <span className="absolute -bottom-1.5 left-0 h-px bg-gold-500 w-0 group-hover:w-full transition-all duration-400" />
              </button>
            ))}
          </nav>

          {/* Desktop CTA + Language Switcher */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-5 flex-shrink-0">
            {/* Language Switcher */}
            <div className="flex items-center gap-1.5 border border-stone-800/50 px-2 py-1.5 rounded-sm">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`text-[11px] font-semibold tracking-[0.15em] uppercase px-2.5 py-1 transition-all duration-300 rounded-sm ${
                    language === lang.code
                      ? 'text-void bg-gold-500'
                      : 'text-stone-500 hover:text-stone-300'
                  }`}
                  aria-label={`Switch to ${lang.label}`}
                  aria-current={language === lang.code ? 'true' : undefined}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <a
              href="tel:+212710891662"
              className="hidden xl:block whitespace-nowrap text-[11px] tracking-wide font-medium transition-colors duration-300"
              style={{ color: '#a8a29e' }}
            >
              <span dir="ltr">+212 710 891 662</span>
            </a>
            <button
              onClick={() => handleNav('#contact')}
              className="btn-primary whitespace-nowrap py-3 px-4 xl:px-5 text-[11px] group"
            >
              {t.nav.scheduleConsultation}
              <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform duration-200 flip-rtl" />
            </button>
          </div>

          {/* Mobile: Language + Menu */}
          <div className="lg:hidden flex items-center gap-2 sm:gap-3">
            {/* Mobile Language Switcher */}
            <div className="flex items-center gap-0.5 border border-stone-800/50 px-1.5 py-1 rounded-sm">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`text-[11px] font-semibold tracking-[0.1em] uppercase px-2 py-1.5 transition-all duration-300 rounded-sm min-h-[36px] min-w-[32px] sm:min-w-[36px] ${
                    language === lang.code
                      ? 'text-void bg-gold-500'
                      : 'text-stone-500 hover:text-stone-300'
                  }`}
                  aria-label={`Switch to ${lang.label}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-stone-300 hover:text-stone-100 transition-colors duration-250 w-11 h-11 flex items-center justify-center border border-stone-800/50"
              aria-label={mobileOpen ? t.nav.close || 'Close menu' : t.nav.open || 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-void flex flex-col overflow-hidden"
          >
            {/* Grid overlay */}
            <div className="absolute inset-0 grid-bg-fine opacity-50 pointer-events-none" />

            <div className="pt-32 px-10 flex flex-col gap-0 divide-y divide-stone-800/35 relative z-10">
              {links.map((l, i) => (
                <motion.button
                  key={l.href}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => handleNav(l.href)}
                  className="text-left text-[1.65rem] font-display text-stone-400 hover:text-gold-500 transition-colors duration-300 py-7 min-h-[56px]"
                >
                  {t.nav[l.labelKey as keyof typeof t.nav] || l.labelKey}
                </motion.button>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.38 }}
              className="px-10 mt-10 flex flex-col gap-4 relative z-10"
            >
              <button onClick={() => handleNav('#contact')} className="btn-primary justify-center py-4 text-[11px]">
                {t.nav.scheduleConsultation}
                <ArrowRight size={13} className="flip-rtl" />
              </button>
              <a href="tel:+212710891662" className="text-center text-stone-500 text-sm py-3 hover:text-gold-500 transition-colors duration-250">
                <span dir="ltr">+212 710 891 662</span>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
