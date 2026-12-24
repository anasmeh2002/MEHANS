import { Mail, Phone, MapPin } from 'lucide-react';
import { site, whatsappLink } from '../../data/site';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';

export function Footer() {
  const { t } = useLanguage();

  const NAV = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.platform, href: '#ai-workflow' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.scheduleConsultation, href: '#contact' },
  ];

  const LEGAL = [
    { label: t.footer.privacy, url: site.privacyUrl },
    { label: t.footer.terms, url: site.termsUrl },
  ].filter((l) => l.url);

  const go = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="classic bg-void border-t border-stone-800/20 pt-16 pb-28 md:pb-8 relative">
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
              <span className="brand font-display text-[17px] font-medium tracking-[0.2em] text-stone-100">MEHANS</span>
            </div>
            <p className="text-stone-700 text-[12px] leading-relaxed">
              {t.footer.tagline}
            </p>
          </AnimatedSection>

          {/* Quick links */}
          <AnimatedSection delay={0.07}>
            <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-stone-700 mb-5">{t.footer.quickLinks}</h4>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              {NAV.map((l) => (
                <button key={l.href} onClick={() => go(l.href)}
                  className="text-stone-600 hover:text-gold-500 text-[12px] transition-colors duration-300">
                  {l.label}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Contact */}
          <AnimatedSection delay={0.14}>
            <h4 className="text-[9px] font-bold tracking-[0.3em] uppercase text-stone-700 mb-5">{t.footer.contact}</h4>
            <div className="flex flex-col gap-3">
              <a href={whatsappLink(t.whatsapp.prefill)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-stone-600 hover:text-gold-500 text-[12px] transition-colors duration-300">
                <WhatsAppIcon size={13} className="text-gold-500/50" />
                <span dir="ltr">+212 606 941 174</span>
              </a>
              <a href="mailto:hello@mehans.space" className="flex items-center gap-2.5 text-stone-600 hover:text-gold-500 text-[12px] transition-colors duration-300">
                <Mail size={12} className="text-gold-500/50" />
                hello@mehans.space
              </a>
              <a href="tel:+212710891662" className="flex items-center gap-2.5 text-stone-600 hover:text-gold-500 text-[12px] transition-colors duration-300">
                <Phone size={12} className="text-gold-500/50" />
                <span dir="ltr">+212 710 891 662</span>
              </a>
              <div className="flex items-center gap-2.5 text-stone-700 text-[12px]">
                <MapPin size={12} className="text-gold-500/50" />
                {t.contact.location}
              </div>
            </div>
          </AnimatedSection>
        </div>

        {/* Bottom bar */}
        <AnimatedSection delay={0.21}>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-stone-800 text-[10px]">{t.footer.copyright}</p>
            <div className="flex gap-6">
              {LEGAL.map(({ label, url }) => (
                <a key={label} href={url} className="text-stone-800 hover:text-stone-600 text-[10px] transition-colors duration-300">
                  {label}
                </a>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </footer>
  );
}
