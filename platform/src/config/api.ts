// Determine backend endpoint:
// 1. Query parameter ?api=... (or ?api=reset to clear) or saved localStorage ('SECUREAI_API_URL').
// 2. VITE_API_URL if set during build/runtime (e.g. .env.production on Vercel).
// 3. Same host port 8000 when running locally over HTTP (localhost, 127.0.0.1, or LAN IP).
// 4. Fallback to active Cloudflare tunnel URL on HTTPS public domains.

const CLOUDFLARE_TUNNEL_URL = 'https://racing-pepper-journey-adrian.trycloudflare.com';

function resolveApiBaseUrl(): string {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const queryApi = params.get('api_url') || params.get('api');
    if (queryApi) {
      if (queryApi === 'reset') {
        localStorage.removeItem('SECUREAI_API_URL');
      } else {
        localStorage.setItem('SECUREAI_API_URL', queryApi);
        return queryApi;
      }
    }
    const saved = localStorage.getItem('SECUREAI_API_URL');
    if (saved && saved.trim() !== '') {
      return saved;
    }
  }

  const envUrl = import.meta.env.VITE_API_URL;
  if (envUrl && envUrl.trim() !== '') {
    return envUrl;
  }
  if (typeof window !== 'undefined' && window.location.protocol === 'http:') {
    return `http://${window.location.hostname}:8000`;
  }
  return CLOUDFLARE_TUNNEL_URL;
}

export const API_BASE_URL = resolveApiBaseUrl().replace(/\/+$/, '');
