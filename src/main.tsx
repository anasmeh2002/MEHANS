import { createRoot } from 'react-dom/client';
import { Root } from './Root';
import { findPage } from './seo/pages';
import './index.css';

createRoot(document.getElementById('root')!).render(<Root page={findPage(window.location.pathname)} />);
