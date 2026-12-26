import { StrictMode } from 'react';
import App from './App';
import { LanguageProvider } from './i18n';
import { GuidePage } from './seo/GuidePage';
import { Page } from './seo/pages';

export function Root({ page }: { page: Page }) {
  return (
    <StrictMode>
      <LanguageProvider page={page}>
        {page.guide ? <GuidePage guide={page.guide} /> : <App />}
      </LanguageProvider>
    </StrictMode>
  );
}
