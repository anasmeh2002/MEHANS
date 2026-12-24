import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';

const titles = {
  en: 'See the system in 30 seconds',
  fr: 'Le système en 30 secondes',
  ar: 'شاهد النظام في 30 ثانية',
};

export function DemoVideo() {
  const { language } = useLanguage();

  return (
    <section id="demo" className="py-20 lg:py-28 bg-void">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <AnimatedSection>
          <h2 className="section-title text-center mb-10" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}>
            {titles[language]}
          </h2>
          {/* key: reload the player when the visitor switches language */}
          <video
            key={language}
            className="w-full aspect-video border border-gold-500/20 rounded-sm bg-void"
            src={`/assets/video/mehans-demo-${language}.mp4`}
            poster={`/assets/video/mehans-demo-poster-${language}.jpg`}
            aria-label={titles[language]}
            controls
            playsInline
            preload="none"
          />
        </AnimatedSection>
      </div>
    </section>
  );
}
