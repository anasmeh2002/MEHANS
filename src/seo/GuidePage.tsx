import { ArrowRight } from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { useLanguage } from '../i18n';
import { Guide, guides } from './guides';
import { HOME } from './pages';

const text = {
  fr: { faq: 'Questions fréquentes', more: 'À lire aussi', cta: 'Voyons ce qui convient à votre agence', whatsapp: 'Écrire sur WhatsApp' },
  ar: { faq: 'أسئلة شائعة', more: 'اقرأ أيضاً', cta: 'لنحدد ما يناسب وكالتك', whatsapp: 'تواصل عبر واتساب' },
};

export function GuidePage({ guide }: { guide: Guide }) {
  const { t } = useLanguage();
  const s = text[guide.lang];
  const home = HOME[guide.lang];
  const related = guides.filter((g) => g.lang === guide.lang && g.key !== guide.key);

  return (
    <>
      <Navbar introDelay={0} />
      <main className="bg-void pt-32 md:pt-40 pb-20 md:pb-28">
        <article className="max-w-3xl mx-auto px-6">
          <nav className="text-[13px] text-stone-400 mb-8 flex flex-wrap gap-2" aria-label="Breadcrumb">
            <a href={home} className="hover:text-gold-500 transition-colors">MEHANS</a>
            <span aria-hidden="true">/</span>
            <span>{guide.label}</span>
          </nav>

          <h1 className="font-display font-medium text-stone-100 leading-[1.15] mb-6" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}>
            {guide.h1}
          </h1>
          <p className="text-stone-300 text-[17px] leading-[1.85] mb-12">{guide.intro}</p>

          {guide.sections.map((sec) => (
            <div key={sec.h} className="mb-10">
              <h2 className="font-display text-stone-100 text-[24px] md:text-[28px] leading-snug mb-4">{sec.h}</h2>
              {sec.p && <p className="text-stone-400 text-[16px] leading-[1.85]">{sec.p}</p>}
              {sec.list && (
                <ul className="flex flex-col gap-3">
                  {sec.list.map((item) => (
                    <li key={item} className="flex gap-3 text-stone-400 text-[16px] leading-[1.75]">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0 mt-[11px]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="mt-14 pt-12 border-t border-stone-800/50">
            <h2 className="font-display text-stone-100 text-[24px] md:text-[28px] mb-6">{s.faq}</h2>
            <dl className="flex flex-col gap-6">
              {guide.faq.map((f) => (
                <div key={f.q}>
                  <dt className="text-stone-200 text-[17px] font-medium mb-2">{f.q}</dt>
                  <dd className="text-stone-400 text-[16px] leading-[1.8]">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-14 p-7 md:p-10 border border-gold-500/25">
            <h2 className="font-display text-stone-100 text-[24px] md:text-[28px] mb-6">{s.cta}</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={`${home}#contact`} className="btn-primary justify-center">
                {t.hero.cta}
                <ArrowRight size={14} className="flip-rtl" />
              </a>
              <a href="https://wa.me/212606941174" target="_blank" rel="noopener noreferrer" className="btn-ghost justify-center">
                {s.whatsapp}
              </a>
            </div>
          </div>

          <nav className="mt-14" aria-label={s.more}>
            <h2 className="font-display text-stone-100 text-[22px] mb-4">{s.more}</h2>
            <ul className="flex flex-col gap-3">
              {related.map((g) => (
                <li key={g.path}>
                  <a href={g.path} className="text-gold-500 hover:text-gold-400 text-[16px]">{g.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </article>
      </main>
      <Footer />
    </>
  );
}
