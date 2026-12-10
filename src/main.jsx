import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { HelmetProvider } from 'react-helmet-async';
import { initConsent, readConsent, hasGlobalPrivacyControl } from './consent/consent';
import './main.css';

initConsent();

const root = document.getElementById('root');
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </React.StrictMode>
);

// Hydrate the prebuilt Impact Stories only at the exact paths they describe.
// The visitor's cookie settings are runtime-only. A returning visitor will
// render from scratch so the server's default cookie prompt is not hydrated.
if (root.hasAttribute('data-impact-static') && !readConsent() && !hasGlobalPrivacyControl()) {
  ReactDOM.hydrateRoot(root, app);
} else {
  ReactDOM.createRoot(root).render(app);
}
