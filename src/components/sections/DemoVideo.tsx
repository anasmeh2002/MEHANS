import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { useLanguage } from '../../i18n';
import { AnimatedSection } from '../ui/AnimatedSection';

const titles = {
  en: 'See the system in 30 seconds',
  fr: 'Le système en 30 secondes',
  ar: 'شوف النظام في 30 ثانية',
};

export function DemoVideo() {
  const { language, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  // Language whose video was started: switching language brings the play button back
  const [startedLang, setStartedLang] = useState('');
  const started = startedLang === language;

  return (
    <section id="demo" className="py-20 lg:py-28 bg-void">
      <div className="max-w-5xl mx-auto px-4 md:px-6 lg:px-10">
        <AnimatedSection>
          <h2 className="section-title text-center mb-6 md:mb-10" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 3rem)' }}>
            {titles[language]}
          </h2>
          {/* key: reload the player when the visitor switches language */}
          <div className="relative">
          <video
            ref={videoRef}
            onPlay={() => setStartedLang(language)}
            key={language}
            className="w-full aspect-video border border-gold-500/20 rounded-sm bg-void"
            src={`/assets/video/mehans-demo-${language}.mp4`}
            poster={`/assets/video/mehans-demo-poster-${language}.jpg`}
            aria-label={titles[language]}
            controls={started}
            playsInline
            preload="none"
          />
          {!started && (
            <button
              type="button"
              onClick={() => { setStartedLang(language); videoRef.current?.play().catch(() => {}); }}
              className="absolute inset-0 w-full flex items-end justify-end p-3 md:p-6"
              aria-label={t.hero.watchDemo}
            >
              <span className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-gold-500 text-void flex items-center justify-center shadow-luxury-sm hover:scale-105 transition-transform">
                <Play className="w-6 h-6 md:w-8 md:h-8 translate-x-0.5" fill="currentColor" aria-hidden="true" />
              </span>
            </button>
          )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
