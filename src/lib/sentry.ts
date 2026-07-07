import * as Sentry from '@sentry/react';

// Initialize Sentry only when DSN is provided via Vite env vars.
const SENTRY_DSN = import.meta.env.VITE_SENTRY_DSN || '';
const ENV = import.meta.env.MODE || 'development';

if (SENTRY_DSN) {
  Sentry.init({
    dsn: SENTRY_DSN,
    tracesSampleRate: Number(import.meta.env.VITE_SENTRY_TRACES_SAMPLE_RATE) || 0.05,
    environment: ENV,
  });
}

export function captureException(e: unknown, context?: Record<string, any>) {
  if (SENTRY_DSN) {
    Sentry.captureException(e, { extra: context });
  } else {
    // Fallback: send to backend log endpoint (best-effort)
    try {
      fetch((import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000') + '/log_error', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: String(e), timestamp: new Date().toISOString() })
      });
    } catch (err) {
      // swallow
      console.error('Failed to send fallback log', err);
    }
  }
}

export default Sentry;
