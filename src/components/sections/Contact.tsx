import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2, User, AtSign, Building2, MessageSquare } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { whatsappLink } from '../../data/site';

export function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: '', email: '', company: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const TRUST_BADGES = [
    t.contact.badge1,
    t.contact.badge2,
    t.contact.badge3,
    t.contact.badge4,
  ];

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [field]: e.target.value });

 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  setLoading(true);

  try {
    const response = await fetch(
      "https://n8n.mehans.space/webhook/mehans-lead",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          company: form.company,
          phone: form.phone,
          message: form.message,
          source: "MEHANS Website",
          submittedAt: new Date().toISOString(),
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Webhook failed");
    }

    setSent(true);

    setForm({
      name: "",
      email: "",
      company: "",
      phone: "",
      message: "",
    });

  } catch (error) {
    console.error(error);
    alert(t.contact.error);
  } finally {
    setLoading(false);
  }
};

  return (
    <section id="contact" className="py-24 md:py-44 lg:py-52 relative overflow-hidden">
      {/* Premium gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950 via-stone-900/95 to-stone-950" />

      {/* Main spotlight effect behind form */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[750px] rounded-full bg-gold-500/[0.05] blur-[160px] pointer-events-none" />

      {/* Secondary ambient glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-gold-500/[0.025] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-gold-500/[0.02] blur-[100px] pointer-events-none" />

      {/* Circuit pattern */}
      <div className="absolute inset-0 circuit-bg opacity-35 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 lg:px-10 relative z-10">

        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <AnimatedSection delay={0}>
            <div className="flex items-center justify-center gap-4 md:gap-5 mb-5 md:mb-7">
              <div className="w-10 md:w-14 h-px bg-gradient-to-r from-transparent to-gold-500/70" />
              <span className="section-label">{t.labels.getStarted}</span>
              <div className="w-10 md:w-14 h-px bg-gradient-to-l from-transparent to-gold-500/70" />
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h2 className="section-title mb-5 md:mb-7" style={{ fontSize: 'clamp(2.1rem, 5vw, 4rem)' }}>
              {t.contact.headline1}<br />
              <span className="italic font-light text-gradient-gold">{t.contact.headline2}</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.12}>
            <p className="text-stone-400 text-[14px] md:text-[15px] max-w-lg mx-auto leading-[1.85] px-2">
              {t.contact.description}
            </p>
          </AnimatedSection>
        </div>

        {/* Trust badges */}
        <AnimatedSection delay={0.16}>
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center gap-2.5 md:gap-3 mb-8 md:mb-12">
            {TRUST_BADGES.map((badge) => (
              <div key={badge} className="flex items-center gap-2 px-3 py-2.5 md:px-5 md:py-2.5 border border-gold-500/30 bg-gold-500/[0.07] rounded-sm min-h-[44px] md:min-h-0">
                <CheckCircle2 size={16} className="md:hidden flex-shrink-0 text-gold-500" />
                <CheckCircle2 size={12} className="hidden md:block text-gold-500" />
                <span className="text-stone-300 text-[12px] font-medium">{badge}</span>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* What happens after booking */}
        <AnimatedSection delay={0.18}>
          <ol className="grid md:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-12">
            {[t.contact.next1, t.contact.next2, t.contact.next3].map((text, i) => (
              <li key={text} className="flex items-start gap-3.5">
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-gold-500/50 text-gold-500 text-sm font-semibold flex items-center justify-center">{i + 1}</span>
                <span className="text-stone-200 text-[15px] leading-[1.55] pt-1">{text}</span>
              </li>
            ))}
          </ol>
        </AnimatedSection>

        {/* Premium form card */}
        <AnimatedSection delay={0.2}>
          <div className="relative">
            <div className="glass-premium rounded-lg overflow-hidden relative">
              {/* Top gold gradient line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

              {/* Corner accents */}
              <div className="hidden md:block absolute top-4 md:top-6 left-4 md:left-6 w-8 md:w-10 h-8 md:h-10 border-l-2 border-t-2 border-gold-500/40" />
              <div className="hidden md:block absolute top-4 md:top-6 right-4 md:right-6 w-8 md:w-10 h-8 md:h-10 border-r-2 border-t-2 border-gold-500/40" />
              <div className="hidden md:block absolute bottom-4 md:bottom-6 left-4 md:left-6 w-8 md:w-10 h-8 md:h-10 border-l-2 border-b-2 border-gold-500/40" />
              <div className="hidden md:block absolute bottom-4 md:bottom-6 right-4 md:right-6 w-8 md:w-10 h-8 md:h-10 border-r-2 border-b-2 border-gold-500/40" />

              <div className="p-5 md:p-10 lg:p-14">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center gap-6 md:gap-8 py-16 md:py-20 text-center"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 border-2 border-gold-500/35 flex items-center justify-center relative rounded-full bg-gold-500/[0.07]">
                      <CheckCircle2 size={32} strokeWidth={1.5} className="md:hidden text-gold-500" />
                      <CheckCircle2 size={36} strokeWidth={1.5} className="hidden md:block text-gold-500" />
                      <div className="absolute -inset-4 md:-inset-5 border border-gold-500/15 rounded-full" />
                    </div>
                    <div>
                      <h3 className="font-display text-[26px] md:text-[32px] text-stone-100 mb-3 md:mb-4">{t.contact.successTitle}</h3>
                      <p className="text-stone-400 text-[14px] md:text-[15px] leading-[1.85]">
                        {t.contact.successDesc}
                      </p>
                    </div>
                    <button
                      onClick={() => setSent(false)}
                      className="text-gold-500/80 hover:text-gold-500 text-[13px] border-b border-gold-500/30 hover:border-gold-500 transition-all duration-200 min-h-[44px] px-4"
                    >
                      {t.contact.successCta}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 md:gap-7">

                    {/* Name + Email */}
                    <div className="grid sm:grid-cols-2 gap-4 md:gap-7">
                      <div className="relative">
                        <div className="absolute start-5 top-1/2 -translate-y-1/2 z-10">
                          <User size={18} className="md:hidden text-stone-500" />
                          <User size={16} className="hidden md:block text-stone-500" />
                        </div>
                        <input
                          type="text"
                          required
                          placeholder={t.contact.formNamePlaceholder}
                          value={form.name}
                          onChange={update('name')}
                          aria-label={t.contact.formNamePlaceholder}
                          className="w-full bg-stone-900/90 border-2 border-stone-700/70 ps-14 pe-5 py-[18px] md:py-5 text-[16px] md:text-[15px] text-stone-200 rounded-sm outline-none transition-all duration-300 focus:border-gold-500/55 focus:bg-stone-900 placeholder:text-stone-600"
                        />
                      </div>
                      <div className="relative">
                        <div className="absolute start-5 top-1/2 -translate-y-1/2 z-10">
                          <AtSign size={18} className="md:hidden text-stone-500" />
                          <AtSign size={16} className="hidden md:block text-stone-500" />
                        </div>
                        <input
                          type="email"
                          required
                          placeholder={t.contact.formEmailPlaceholder}
                          value={form.email}
                          onChange={update('email')}
                          aria-label={t.contact.formEmailPlaceholder}
                          className="w-full bg-stone-900/90 border-2 border-stone-700/70 ps-14 pe-5 py-[18px] md:py-5 text-[16px] md:text-[15px] text-stone-200 rounded-sm outline-none transition-all duration-300 focus:border-gold-500/55 focus:bg-stone-900 placeholder:text-stone-600"
                        />
                      </div>
                    </div>

                    {/* Company + Phone */}
                    <div className="grid sm:grid-cols-2 gap-4 md:gap-7">
                      <div className="relative">
                        <div className="absolute start-5 top-1/2 -translate-y-1/2 z-10">
                          <Building2 size={18} className="md:hidden text-stone-500" />
                          <Building2 size={16} className="hidden md:block text-stone-500" />
                        </div>
                        <input
                          type="text"
                          required
                          placeholder={t.contact.formCompanyPlaceholder}
                          value={form.company}
                          onChange={update('company')}
                          aria-label={t.contact.formCompanyPlaceholder}
                          className="w-full bg-stone-900/90 border-2 border-stone-700/70 ps-14 pe-5 py-[18px] md:py-5 text-[16px] md:text-[15px] text-stone-200 rounded-sm outline-none transition-all duration-300 focus:border-gold-500/55 focus:bg-stone-900 placeholder:text-stone-600"
                        />
                      </div>
                      <div className="relative">
                        <div className="absolute start-5 top-1/2 -translate-y-1/2 z-10">
                          <Phone size={18} className="md:hidden text-stone-500" />
                          <Phone size={16} className="hidden md:block text-stone-500" />
                        </div>
                        <input
                          type="tel"
                          placeholder={t.contact.formPhonePlaceholder}
                          value={form.phone}
                          onChange={update('phone')}
                          aria-label={t.contact.formPhonePlaceholder}
                          className="w-full bg-stone-900/90 border-2 border-stone-700/70 ps-14 pe-5 py-[18px] md:py-5 text-[16px] md:text-[15px] text-stone-200 rounded-sm outline-none transition-all duration-300 focus:border-gold-500/55 focus:bg-stone-900 placeholder:text-stone-600"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div className="relative">
                      <div className="absolute start-5 top-5 z-10">
                        <MessageSquare size={18} className="md:hidden text-stone-500" />
                        <MessageSquare size={16} className="hidden md:block text-stone-500" />
                      </div>
                      <textarea
                        rows={4}
                        required
                        placeholder={t.contact.formMessagePlaceholder}
                        value={form.message}
                        onChange={update('message')}
                        aria-label={t.contact.formMessagePlaceholder}
                        className="w-full bg-stone-900/90 border-2 border-stone-700/70 ps-14 pe-5 py-5 text-[16px] md:text-[15px] text-stone-200 rounded-sm outline-none transition-all duration-300 focus:border-gold-500/55 focus:bg-stone-900 resize-none placeholder:text-stone-600"
                      />
                    </div>

                    {/* Helper note */}
                    <p className="text-stone-600 text-[12px] leading-[1.7] -mt-2">
                      {t.contact.formNote}
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full btn-primary justify-center py-5 md:py-5 text-[13px] tracking-[0.25em] disabled:opacity-50 disabled:cursor-not-allowed mt-2 md:mt-4 rounded-sm min-h-[52px]"
                      aria-label={t.contact.formSubmit}
                    >
                      {loading ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                          className="w-5 h-5 border-2 border-stone-900 border-t-transparent rounded-full"
                        />
                      ) : (
                        <>
                          {t.contact.formSubmit}
                          <ArrowRight size={15} className="flip-rtl" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Contact info below */}
            <div className="mt-6 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              <a href={whatsappLink(t.whatsapp.prefill)} target="_blank" rel="noopener noreferrer" className="group flex sm:flex-col items-center gap-3 p-4 md:p-6 border border-[#25D366]/40 hover:border-[#25D366] bg-[#25D366]/[0.07] rounded-sm transition-all duration-300">
                <WhatsAppIcon size={21} className="text-[#25D366]" />
                <span className="text-stone-200 text-[13px] font-medium">{t.whatsapp.button}</span>
              </a>
              <a href="mailto:hello@mehans.space" className="group flex sm:flex-col items-center gap-3 p-4 md:p-6 border border-stone-700/50 hover:border-gold-500/40 bg-stone-900/40 hover:bg-gold-500/[0.05] rounded-sm transition-all duration-300 " aria-label="Email us at hello@mehans.space">
                <Mail size={22} className="md:hidden text-gold-500/60 group-hover:text-gold-500 transition-colors duration-300" />
                <Mail size={20} className="hidden md:block text-gold-500/60 group-hover:text-gold-500 transition-colors duration-300" />
                <span className="text-stone-400 group-hover:text-gold-500 text-[13px] font-medium transition-colors duration-300">hello@mehans.space</span>
              </a>
              <a href="tel:+212710891662" className="group flex sm:flex-col items-center gap-3 p-4 md:p-6 border border-stone-700/50 hover:border-gold-500/40 bg-stone-900/40 hover:bg-gold-500/[0.05] rounded-sm transition-all duration-300 " aria-label="Call us at +212 710 891 662">
                <Phone size={22} className="md:hidden text-gold-500/60 group-hover:text-gold-500 transition-colors duration-300" />
                <Phone size={20} className="hidden md:block text-gold-500/60 group-hover:text-gold-500 transition-colors duration-300" />
                <span className="text-stone-400 group-hover:text-gold-500 text-[13px] font-medium transition-colors duration-300" dir="ltr">+212 710 891 662</span>
              </a>
              <div className="flex sm:flex-col items-center gap-3 p-4 md:p-6 border border-stone-700/50 bg-stone-900/40 rounded-sm">
                <MapPin size={22} className="md:hidden text-gold-500/60" />
                <MapPin size={20} className="hidden md:block text-gold-500/60" />
                <span className="text-stone-500 text-[13px]">{t.contact.location}</span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
