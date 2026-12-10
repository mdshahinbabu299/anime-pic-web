import { API_BASE_URL } from '../api/client';

const ALLOWED_PROXY_HOSTS = new Set([
  'w.wallhaven.cc',
  'th.wallhaven.cc',
  'konachan.net',
  'www.konachan.net',
  'konachan.com',
  'www.konachan.com',
  'safebooru.com',
  'www.safebooru.com',
  'safebooru.donmai.us',
  'yande.re',
  'nekos.best',
  'pic.re',
  'cdn.pic.re',
  's4.anilist.co',
]);

export function isProxyable(url: string): boolean {
  try {
    return ALLOWED_PROXY_HOSTS.has(new URL(url).hostname);
  } catch {
    return false;
  }
}

export function proxyUrl(url: string): string | null {
  if (!isProxyable(url)) return null;
  return `${API_BASE_URL}/api/v1/img?u=${encodeURIComponent(url)}`;
}

export function safeValidUrl(url: string): string | null {
  try {
    const u = new URL(url);
    return (u.protocol === 'https:' || u.protocol === 'http:') ? u.toString() : null;
  } catch {
    return null;
  }
}

export function characterName(slug: string): string {
  return slug
    .split('-')
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(' ');
}
