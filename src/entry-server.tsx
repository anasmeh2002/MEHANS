// Used at build time only (vite.config.ts): turns every page into ready-made HTML for search engines
import { renderToString } from 'react-dom/server';
import { Root } from './Root';
import { pages, headTags, sitemap, Page } from './seo/pages';

export const render = (page: Page) => renderToString(<Root page={page} />);
export { pages, headTags, sitemap };
