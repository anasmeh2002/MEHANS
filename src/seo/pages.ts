import { translations, Language } from '../i18n/translations';
import { guides, Guide } from './guides';

// The host that answers directly: mehans.space redirects to it
export const SITE = 'https://www.mehans.space';
export const SOCIAL = {
  instagram: 'https://www.instagram.com/mehans.space/',
  facebook: 'https://www.facebook.com/mehans.space/',
  linkedin: 'https://www.linkedin.com/company/mehans/',
};
// The founder's own profile, so it describes the person and not the company
export const FOUNDER_LINKEDIN = 'https://www.linkedin.com/in/anasmehdaoui/';
export const HOME: Record<Language, string> = { en: '/', fr: '/fr', ar: '/ar' };

export interface Page {
  path: string;
  lang: Language;
  title: string;
  description: string;
  guide?: Guide;
}

export const pages: Page[] = [
  ...(['en', 'fr', 'ar'] as Language[]).map((lang) => ({
    path: HOME[lang],
    lang,
    title: translations[lang].meta.title,
    description: translations[lang].meta.description,
  })),
  ...guides.map((guide) => ({ path: guide.path, lang: guide.lang, title: guide.title, description: guide.description, guide })),
];

export const findPage = (pathname: string) =>
  pages.find((p) => p.path === (pathname.replace(/\/+$/, '') || '/')) ?? pages[0];

/** Same page in the other languages (used by the switcher and by hreflang). */
export const alternates = (page: Page) =>
  pages.filter((p) => p.guide?.key === page.guide?.key);

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const LOCALE: Record<Language, string> = { en: 'en_US', fr: 'fr_FR', ar: 'ar_MA' };

function schema(page: Page) {
  const t = translations[page.lang];
  const url = SITE + page.path;
  const org = { '@id': `${SITE}/#organization` };
  const faq = page.guide
    ? page.guide.faq
    : ([1, 2, 3, 4, 5, 6] as const).map((n) => ({ q: t.faq[`q${n}`], a: t.faq[`a${n}`] }));

  const graph: object[] = [
    {
      '@type': 'ProfessionalService',
      ...org,
      name: 'MEHANS',
      alternateName: ['ميهانس', 'Mehans', 'mehans.space'],
      url: `${SITE}/`,
      logo: `${SITE}/logo.png`,
      image: `${SITE}/og-image.jpg`,
      description: translations[page.lang].meta.description,
      email: 'hello@mehans.space',
      telephone: '+212710891662',
      address: { '@type': 'PostalAddress', streetAddress: 'Mahaj Riad', addressLocality: 'Rabat', addressCountry: 'MA' },
      areaServed: { '@type': 'Country', name: 'Morocco' },
      founder: { '@type': 'Person', name: 'Anas Mehdaoui', jobTitle: t.founder.role, sameAs: [FOUNDER_LINKEDIN] },
      sameAs: Object.values(SOCIAL),
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+212606941174',
        availableLanguage: ['ar', 'fr', 'en'],
      },
    },
    { '@type': 'WebSite', '@id': `${SITE}/#website`, name: 'MEHANS', alternateName: ['ميهانس', 'mehans.space'], url: `${SITE}/`, publisher: org },
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, inLanguage: page.lang, isPartOf: { '@id': `${SITE}/#website` }, about: org },
    { '@type': 'FAQPage', inLanguage: page.lang, mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  if (page.guide) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'MEHANS', item: SITE + HOME[page.lang] },
        { '@type': 'ListItem', position: 2, name: page.guide.label, item: url },
      ],
    });
  } else {
    graph.push({
      '@type': 'VideoObject',
      name: page.title,
      description: page.description,
      thumbnailUrl: `${SITE}/assets/video/mehans-demo-poster-${page.lang}.jpg`,
      contentUrl: `${SITE}/assets/video/mehans-demo-${page.lang}.mp4`,
      uploadDate: '2026-12-24T12:00:00+01:00',
      duration: 'PT30S',
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function headTags(page: Page) {
  const url = SITE + page.path;
  const alts = alternates(page);
  const fallback = alts.find((p) => p.lang === 'en') ?? alts.find((p) => p.lang === 'fr') ?? page;
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`,
    `<link rel="canonical" href="${url}" />`,
    ...alts.map((p) => `<link rel="alternate" hreflang="${p.lang}" href="${SITE}${p.path}" />`),
    `<link rel="alternate" hreflang="x-default" href="${SITE}${fallback.path}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="MEHANS" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${SITE}/og-image.jpg" />`,
    `<meta property="og:locale" content="${LOCALE[page.lang]}" />`,
    ...alts.filter((p) => p !== page).map((p) => `<meta property="og:locale:alternate" content="${LOCALE[p.lang]}" />`),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${SITE}/og-image.jpg" />`,
    `<script type="application/ld+json">${JSON.stringify(schema(page)).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}

export function sitemap() {
  const urls = pages.map((page) => {
    const links = alternates(page).map((p) => `    <xhtml:link rel="alternate" hreflang="${p.lang}" href="${SITE}${p.path}" />`);
    return `  <url>\n    <loc>${SITE}${page.path}</loc>\n${links.join('\n')}\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}
