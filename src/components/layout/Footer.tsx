import { Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { FOUNDER_LINKEDIN, HOME, SOCIAL } from '../../seo/pages';
import { guides } from '../../seo/guides';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { AnimatedSection } from '../ui/AnimatedSection';

export function Footer() {
  const { t, language } = useLanguage();

  const NAV = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.platform, href: '#workflow' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.scheduleConsultation, href: '#contact' },
  ];

  const go = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
    else window.location.href = HOME[language] + href;
  };

  const topics = guides.filter((g) => g.lang === language);

  return (
    <footer className="bg-void border-t border-stone-800/20 pt-16 pb-8 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/15 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12 pb-12 border-b border-stone-800/20">

          {/* Brand */}
          <AnimatedSection delay={0}>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.png"
                alt="MEHANS"
                width={32}
                height={32}
                className="w-8 h-8 object-contain shrink-0"
              />
              <span className="font-display text-[17px] font-medium tracking-[0.2em] text-stone-100">MEHANS</span>
            </div>
            <p className="text-stone-400 text-[14px] leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { href: SOCIAL.instagram, label: 'Instagram', Icon: Instagram },
                { href: SOCIAL.facebook, label: 'Facebook', Icon: Facebook },
                { href: FOUNDER_LINKEDIN, label: 'LinkedIn', Icon: Linkedin },
              ].map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer me" aria-label={`MEHANS ${label}`}
                  className="w-11 h-11 flex items-center justify-center border border-stone-800 text-stone-400 hover:text-gold-500 hover:border-gold-500/50 transition-colors duration-300">
                  <Icon size={18} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Quick links */}
          <AnimatedSection delay={0.07}>
            <h4 className="text-[11px] font-bold tracking-[0.3em] uppercase text-stone-400 mb-5">{t.footer.quickLinks}</h4>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {NAV.map((l) => (
                <button key={l.href} onClick={() => go(l.href)}
                  className="text-stone-400 hover:text-gold-500 text-[14px] transition-colors duration-300">
                  {l.label}
                </button>
              ))}
            </div>
            {topics.length > 0 && (
              <ul className="flex flex-col gap-3 mt-5">
                {topics.map((g) => (
                  <li key={g.path}>
                    <a href={g.path} className="text-stone-400 hover:text-gold-500 text-[14px] transition-colors duration-300">{g.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </AnimatedSection>

          {/* Contact */}
          <AnimatedSection delay={0.14}>
            <h4 className="text-[11px] font-bold tracking-[0.3em] uppercase text-stone-400 mb-5">{t.footer.contact}</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@mehans.space" className="flex items-center gap-2.5 text-stone-400 hover:text-gold-500 text-[14px] transition-colors duration-300">
                <Mail size={16} className="text-gold-500/80" />
                hello@mehans.space
              </a>
              <a href="tel:+212710891662" className="flex items-center gap-2.5 text-stone-400 hover:text-gold-500 text-[14px] transition-colors duration-300">
                <Phone size={16} className="text-gold-500/80" />
                <span dir="ltr">+212 710 891 662</span>
              </a>
              <a href="https://wa.me/212606941174" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp +212 606 941 174" className="flex items-center gap-2.5 text-stone-400 hover:text-gold-500 text-[14px] transition-colors duration-300">
                <WhatsAppIcon size={16} className="text-gold-500/80" />
                <span dir="ltr">+212 606 941 174</span>
              </a>
              <div className="flex items-center gap-2.5 text-stone-400 text-[14px]">
                <MapPin size={16} className="text-gold-500/80" />
                {t.contact.location}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom bar */}
        <div>
          <div className="flex flex-col items-center gap-4">
            <nav className="flex gap-5 text-[13px] text-stone-400" aria-label="Languages">
              <a href="/" hrefLang="en" className="hover:text-gold-500">English</a>
              <a href="/fr" hrefLang="fr" className="hover:text-gold-500">Français</a>
              <a href="/ar" hrefLang="ar" className="hover:text-gold-500">العربية</a>
            </nav>
            <p className="text-stone-400 text-[11px]">{t.footer.copyright}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
