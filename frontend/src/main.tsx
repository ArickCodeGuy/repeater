import 'react-uikit/styles';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import { seedDemoData } from './storage/seedDemoData';
import { initTheme } from './utils/theme';

initTheme();
seedDemoData();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* `BASE_URL`: `/` locally, `/repeater/` on GitHub Pages (`GH_PAGES_BASE`) */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
