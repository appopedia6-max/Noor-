import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { AppErrorBoundary } from './components/AppErrorBoundary.tsx';
import './index.css';

// Only register Service Worker in production builds — dev SW causes reload loops in mobile/iframe previews.
if (import.meta.env.PROD && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  try {
    registerSW({
      immediate: true,
      onRegisteredSW(_swUrl, registration) {
        if (!registration) return;
        // Gentle background check without forced reload loops
        window.setTimeout(() => {
          registration.update().catch(() => {});
        }, 15000);
      },
      onRegisterError() {
        // Never block app boot if SW fails on restricted mobile WebViews
      },
    });
  } catch {
    // Skip SW if unsupported
  }
} else if (!import.meta.env.PROD && typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
  // Proactively clean up any stale dev SW from earlier sessions
  navigator.serviceWorker
    .getRegistrations()
    .then((regs) => regs.forEach((r) => r.unregister().catch(() => {})))
    .catch(() => {});
}

// Recover gracefully if a lazy chunk fails after a new deploy
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  try {
    if (sessionStorage.getItem('noor-chunk-reload') !== '1') {
      sessionStorage.setItem('noor-chunk-reload', '1');
      window.location.reload();
    }
  } catch {
    // ignore
  }
});

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  );
}
