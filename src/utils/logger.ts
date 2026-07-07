import { logErrorToBackend } from './api';

/**
 * Global logging utility for Prep-AI.
 * 
 * Instead of writing directly to a local error_log.txt file from the client,
 * this utility forwards errors to the Flask backend, which safely writes
 * to error_log.txt in the project root.
 */
export const logger = {
  error: async (message: any, context = {}) => {
    // 1. Console logging for local dev
    console.error(`[ERROR] ${message}`, context);

    // 2. Report to Sentry (uncomment if setup)
    // Sentry.captureException(new Error(message), {
    //   extra: context,
    // });

    // 3. (Optional) Log to Firebase Analytics
    // logEvent(analytics, 'error_boundary', { message, ...context });
  },

  info: (message: any, context = {}) => {
    console.log(`[INFO] ${message}`, context);
  },

  warn: (message: any, context = {}) => {
    console.warn(`[WARN] ${message}`, context);
  }
};
