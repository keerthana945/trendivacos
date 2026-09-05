const configuredApiUrl = import.meta.env.VITE_API_URL?.replace(/\/$/, '');

/**
 * Uses Vite's local /api proxy during development and the deployed API in production.
 */
export const apiUrl = (path: string) => `${configuredApiUrl ?? ''}${path}`;
