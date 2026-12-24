import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../i18n';

/* Official monochrome SVG logos (Simple Icons / official sources).
   All use viewBox 0 0 24 24 for uniform scaling. */
const logos = [
  {
    name: 'Google',
    viewBox: '0 0 24 24',
    path: 'M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z',
  },
  {
    name: 'Microsoft',
    viewBox: '0 0 23 23',
    path: 'M0 0h11v11H0z M12 0h11v11H12z M0 12h11v11H0z M12 12h11v11H12z',
  },
  {
    name: 'AWS',
    viewBox: '0 0 24 24',
    path: 'M6.763 10.2c0 .293.032.532.096.81.064.267.16.512.288.736.048.064.064.128.064.192 0 .288-.192.576-.576.576h-.96c-.064 0-.128-.016-.176-.032a.483.483 0 0 1-.16-.112 1.78 1.78 0 0 1-.288-.768 4.87 4.87 0 0 1-.112-1.04c0-1.872 1.024-3.52 3.008-4.96C8.835 4.384 11.315 3.6 14.435 3.6c2.56 0 4.64.624 6.24 1.872 1.6 1.248 2.4 2.88 2.4 4.896 0 2.56-.848 4.736-2.544 6.528-1.696 1.792-3.904 2.688-6.624 2.688-.448 0-.864-.016-1.248-.048-.384-.032-.736-.096-1.056-.192l.816-3.072c.32.096.672.16 1.056.192.384.032.768.048 1.152.048 1.6 0 2.88-.512 3.84-1.536.96-1.024 1.44-2.24 1.44-3.648 0-1.216-.448-2.176-1.344-2.88-.896-.704-2.08-1.056-3.552-1.056-1.376 0-2.624.224-3.744.672-1.12.448-2.048 1.056-2.784 1.824-.736.768-1.312 1.632-1.728 2.592-.416.96-.624 1.952-.624 2.976 0 .736.112 1.392.336 1.968.224.576.528 1.056.912 1.44.384.384.832.672 1.344.864.512.192 1.056.288 1.632.288.736 0 1.408-.128 2.016-.384.608-.256 1.152-.608 1.632-1.056.48-.448.864-.976 1.152-1.584.288-.608.448-1.248.48-1.92-.384.288-.832.512-1.344.672-.512.16-1.024.24-1.536.24-.512 0-.976-.08-1.392-.24a3.36 3.36 0 0 1-1.104-.672 3.12 3.12 0 0 1-.736-1.056 3.36 3.36 0 0 1-.272-1.36c0-.512.096-.992.288-1.44.192-.448.448-.832.768-1.152.32-.32.704-.576 1.152-.768.448-.192.928-.288 1.44-.288.544 0 1.024.096 1.44.288.416.192.768.448 1.056.768.288.32.512.704.672 1.152.16.448.24.928.24 1.44 0 .96-.176 1.872-.528 2.736a6.72 6.72 0 0 1-1.44 2.208 6.72 6.72 0 0 1-2.208 1.472c-.864.352-1.808.528-2.832.528-.864 0-1.664-.144-2.4-.432a5.76 5.76 0 0 1-1.92-1.2 5.76 5.76 0 0 1-1.28-1.872c-.32-.736-.48-1.536-.48-2.4 0-.864.16-1.68.48-2.448.32-.768.768-1.472 1.344-2.112a6.4 6.4 0 0 1 2.016-1.472c.768-.352 1.6-.528 2.496-.528.384 0 .736.032 1.056.096.32.064.608.16.864.288z',
  },
  {
    name: 'Meta',
    viewBox: '0 0 24 24',
    path: 'M6.515 11.376c0-3.107 1.493-6.293 4.485-6.293 2.992 0 4.485 3.186 4.485 6.293 0 .16-.003.318-.009.474-1.275-.634-2.86-.947-4.476-.947-1.616 0-3.201.313-4.476.947a13.36 13.36 0 0 1-.009-.474zm4.485 2.293c1.616 0 3.201.313 4.476.947-.276 2.966-1.69 5.346-4.476 5.346-2.786 0-4.2-2.38-4.476-5.346a9.527 9.527 0 0 1 4.476-.947zM12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0z',
  },
  {
    name: 'Slack',
    viewBox: '0 0 24 24',
    path: 'M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zm10.122 2.521a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.268 0a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zm-2.523 10.122a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zm0-1.268a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z',
  },
  {
    name: 'Stripe',
    viewBox: '0 0 24 24',
    path: 'M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.039 2.467 5.76 6.476 7.219 2.585.92 3.445 1.574 3.445 2.583 0 .98-.84 1.545-2.354 1.545-1.875 0-4.965-.921-6.99-2.109l-.9 5.555C5.175 22.99 8.385 24 11.714 24c2.641 0 4.843-.624 6.328-1.813 1.664-1.305 2.525-3.236 2.525-5.732 0-4.128-2.524-5.851-6.591-7.305z',
  },
  {
    name: 'HubSpot',
    viewBox: '0 0 24 24',
    path: 'M22.263 10.356a5.263 5.263 0 0 0-3.958-5.09V3.158a1.578 1.578 0 1 0-3.157 0V5.27a5.263 5.263 0 0 0-2.36 9.1l-3.558 4.742a1.578 1.578 0 0 0 2.52 1.892l3.557-4.742a5.253 5.253 0 0 0 1.78.308 5.263 5.263 0 0 0 5.176-6.214zm-5.176 3.38a2.105 2.105 0 1 1 0-4.21 2.105 2.105 0 0 1 0 4.21zM7.737 6.316A3.158 3.158 0 1 1 4.579 9.47a3.158 3.158 0 0 1 3.158-3.154zm0 8.421a5.263 5.263 0 1 1 0-10.526 5.263 5.263 0 0 1 0 10.526z',
  },
  {
    name: 'Salesforce',
    viewBox: '0 0 24 24',
    path: 'M10.002 6.33c.752-.8 1.807-1.3 2.983-1.3 1.56 0 2.926.87 3.653 2.162a5.39 5.39 0 0 1 2.139-.442c2.98 0 5.394 2.422 5.394 5.414 0 2.991-2.414 5.414-5.394 5.414-.38 0-.75-.041-1.106-.117a4.12 4.12 0 0 1-3.54 2.017 4.1 4.1 0 0 1-1.85-.439 4.872 4.872 0 0 1-4.506 3.016c-2.028 0-3.773-1.235-4.532-3.008-.283.055-.574.085-.873.085C1.233 19.132 0 17.897 0 16.373c0-.915.438-1.73 1.115-2.244a5.102 5.102 0 0 1-.408-2.006C.707 9.12 3.11 6.71 6.087 6.71c1.476 0 2.816.595 3.793 1.561a4.88 4.88 0 0 1 .122-1.94z',
  },
  {
    name: 'Notion',
    viewBox: '0 0 24 24',
    path: 'M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.886l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933z',
  },
  {
    name: 'Dropbox',
    viewBox: '0 0 24 24',
    path: 'M6 1.5 0 5.25l6 3.75 6-3.75L6 1.5zm12 0-6 3.75 6 3.75 6-3.75L18 1.5zM0 12.75 6 16.5l6-3.75-6-3.75L0 12.75zm18-3.75-6 3.75 6 3.75 6-3.75-6-3.75zM6 17.625 12 21.375l6-3.75-6-3.75-6 3.75z',
  },
  {
    name: 'Twilio',
    viewBox: '0 0 24 24',
    path: 'M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 18a6 6 0 1 1 0-12 6 6 0 0 1 0 12zm0-9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm-6 3a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm12 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  },
];

function LogoItem({ logo }: { logo: typeof logos[number] }) {
  return (
    <div className="trusted-logo flex-shrink-0 flex flex-col items-center justify-center mx-6 md:mx-10">
      <svg
        viewBox={logo.viewBox}
        fill="currentColor"
        className="h-8 md:h-9 w-auto"
        aria-label={logo.name}
        role="img"
      >
        <path d={logo.path} />
      </svg>
      <span className="trusted-logo-name mt-2 text-[11px] font-medium tracking-[0.12em] uppercase text-stone-400">
        {logo.name}
      </span>
    </div>
  );
}

export function TrustedBy() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  // Lazy render: only mount the marquee when the section approaches the viewport.
  // Prevents CLS by reserving the section height via min-height on the container.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const doubled = [...logos, ...logos];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080808] overflow-hidden"
      style={{ marginTop: '-50px' }}
    >
      {/* Top separator */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-stone-700/50 to-transparent" />
      {/* Bottom gold accent */}
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-500/18 to-transparent" />

      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 90% at 50% 50%, rgba(201,168,76,0.022) 0%, transparent 68%)' }}
      />

      {/* Header — pure CSS fade-up, no Framer Motion */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-14 pb-10 text-center">
        <p className="trusted-fade-up text-[11px] font-bold tracking-[0.2em] uppercase text-gold-500 mb-3">
          {t.trustedBy.title}
        </p>
        <p
          className="trusted-fade-up text-stone-400 text-[13px] max-w-md mx-auto leading-relaxed"
          style={{ animationDelay: '0.1s' }}
        >
          {t.trustedBy.description}
        </p>
      </div>

      {/* Marquee strip — min-height prevents CLS before lazy mount */}
      <div className="relative pb-14" style={{ minHeight: '140px' }}>
        {/* Left edge fade */}
        <div
          aria-hidden="true"
          className="absolute left-0 top-0 bottom-0 w-28 md:w-48 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #080808 0%, rgba(8,8,8,0) 100%)' }}
        />
        {/* Right edge fade */}
        <div
          aria-hidden="true"
          className="absolute right-0 top-0 bottom-0 w-28 md:w-48 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #080808 0%, rgba(8,8,8,0) 100%)' }}
        />

        {/* Scrolling row — only the track animates, not individual logos */}
        {visible && (
          <div className="overflow-hidden group" aria-hidden="true" dir="ltr">
            <div className="trusted-marquee-track flex w-max group-hover:[animation-play-state:paused]">
              {doubled.map((logo, i) => (
                <LogoItem key={`${logo.name}-${i}`} logo={logo} />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
