import { ArrowRight, Globe, Search } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { guides } from '../../seo/guides';
import { AnimatedSection } from '../ui/AnimatedSection';

const text = {
  en: {
    label: 'WEBSITE & GOOGLE',
    title1: 'Be found on Google.',
    title2: 'Then turn visits into inquiries.',
    description: 'No website, or one that brings no inquiries? We build it, prepare it for Google and connect it to your CRM and WhatsApp.',
    siteTitle: 'Real estate website',
    siteDesc: 'Your properties presented clearly, on phone and desktop.',
    siteList: ['Property pages with photos, price and area', 'A WhatsApp button and inquiry form on every property', 'Every inquiry recorded in your CRM', 'Arabic, French and English when you need them'],
    seoTitle: 'Google visibility (SEO)',
    seoDesc: 'We improve what helps nearby buyers find your agency.',
    seoList: ['Pages for the cities, areas and property types people search for', 'Speed, titles, structure and indexing', 'Google Business Profile set up and completed', 'Search Console tracking, so you see the progress'],
    note: 'SEO takes time, and nobody can honestly guarantee first place on Google.',
    cta: 'Talk about your website',
    more: '',
  },
  fr: {
    label: 'SITE WEB & GOOGLE',
    title1: 'Soyez trouvé.',
    title2: 'Puis transformez les visites en demandes.',
    description: 'Pas de site, ou un site qui n’apporte aucune demande ? Nous le créons, nous le préparons pour Google et nous le relions à votre CRM et à WhatsApp.',
    siteTitle: 'Site web immobilier',
    siteDesc: 'Vos biens présentés clairement, sur téléphone et ordinateur.',
    siteList: ['Des fiches avec photos, prix et surface', 'Un bouton WhatsApp et un formulaire sur chaque bien', 'Chaque demande enregistrée dans votre CRM', 'Arabe, français et anglais selon vos besoins'],
    seoTitle: 'Visibilité sur Google (SEO)',
    seoDesc: 'Nous améliorons ce qui aide les acheteurs proches de vous à trouver votre agence.',
    seoList: ['Des pages pour les villes, quartiers et types de biens recherchés', 'Vitesse, titres, structure et indexation', 'Fiche Google Business créée et complétée', 'Suivi dans Search Console pour voir les progrès'],
    note: 'Le SEO demande du temps, et personne ne peut garantir honnêtement la première place sur Google.',
    cta: 'Parler de votre site',
    more: 'En savoir plus sur le site et le SEO',
  },
  ar: {
    label: 'الموقع وGoogle',
    title1: 'اجعل العملاء يجدونك',
    title2: 'ثم حوّل الزيارات إلى طلبات',
    description: 'ليس لديك موقع، أو لديك موقع لا يجلب أي طلب؟ ننشئه ونهيئه لمحرك Google ونربطه بنظام CRM وواتساب.',
    siteTitle: 'موقع إلكتروني عقاري',
    siteDesc: 'عقاراتك معروضة بوضوح على الهاتف والحاسوب.',
    siteList: ['صفحة لكل عقار بالصور والسعر والمساحة', 'زر واتساب ونموذج طلب في كل عقار', 'تسجيل كل طلب في نظام CRM', 'العربية والفرنسية والإنجليزية حسب حاجتك'],
    seoTitle: 'الظهور في Google (SEO)',
    seoDesc: 'نحسّن ما يساعد المشترين القريبين منك على إيجاد وكالتك.',
    seoList: ['صفحات للمدن والأحياء وأنواع العقارات التي يبحث عنها الناس', 'السرعة والعناوين وبنية الموقع والفهرسة', 'إعداد ملفك على Google Business واستكماله', 'متابعة في Search Console لترى التقدم'],
    note: 'تحسين الظهور يحتاج إلى وقت، ولا أحد يستطيع أن يضمن بصدق المرتبة الأولى في Google.',
    cta: 'تحدث معنا عن موقعك',
    more: 'اعرف المزيد عن الموقع وSEO',
  },
};

export function WebSeo() {
  const { language } = useLanguage();
  const s = text[language];
  const guide = guides.find((g) => g.key === 'website' && g.lang === language);
  const cards = [
    { Icon: Globe, title: s.siteTitle, desc: s.siteDesc, list: s.siteList },
    { Icon: Search, title: s.seoTitle, desc: s.seoDesc, list: s.seoList },
  ];

  return (
    <section id="website" className="py-20 md:py-28 bg-void relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-gold-500" />
              <span className="section-label">{s.label}</span>
            </div>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 4.2vw, 3.5rem)' }}>
              {s.title1}<br />
              <span className="italic font-light text-stone-500">{s.title2}</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <p className="text-stone-400 text-[15px] leading-[1.8] max-w-sm">{s.description}</p>
          </AnimatedSection>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone-800/30">
          {cards.map(({ Icon, title, desc, list }, i) => (
            <AnimatedSection key={title} delay={i * 0.06}>
              <div className="bg-stone-950 border border-stone-800/50 px-7 py-8 md:px-10 md:py-11 h-full flex flex-col">
                <div className="w-14 h-14 border border-stone-700/60 flex items-center justify-center rounded-sm">
                  <Icon size={22} strokeWidth={1.5} className="text-gold-500" />
                </div>
                <h3 className="text-stone-100 font-medium text-[20px] leading-snug pt-6 pb-3">{title}</h3>
                <p className="text-stone-400 text-[15px] leading-[1.8] mb-6">{desc}</p>
                <ul className="flex flex-col gap-3">
                  {list.map((item) => (
                    <li key={item} className="flex gap-3 text-stone-300 text-[15px] leading-[1.7]">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0 mt-[10px]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.15}>
          <div className="mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <p className="text-stone-400 text-[14px] leading-[1.7] max-w-md">{s.note}</p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              {guide && <a href={guide.path} className="text-gold-500 hover:text-gold-400 text-[15px]">{s.more}</a>}
              <a href="#contact" className="btn-primary justify-center">
                {s.cta}
                <ArrowRight size={14} className="flip-rtl" />
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
