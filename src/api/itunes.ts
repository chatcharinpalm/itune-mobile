import { Platform } from 'react-native';
import { ITunesResult, ITunesSearchResponse, MediaKind } from '@/types';

const SEARCH_URL = 'https://itunes.apple.com/search';

// The iTunes catalog differs per storefront, so a term that matches nothing in
// one country's catalog can still match in another. Try a small set of
// storefronts in order and keep the first one that actually finds something.
const FALLBACK_COUNTRIES = ['US', 'TH', 'GB'];

function buildUrl(term: string, entity: MediaKind, limit: number, country: string) {
  const url = new URL(SEARCH_URL);
  url.searchParams.append('term', term);
  url.searchParams.append('media', entity === 'musicVideo' ? 'musicVideo' : 'music');
  url.searchParams.append('entity', entity);
  url.searchParams.append('limit', String(limit));
  url.searchParams.append('country', country);
  return url;
}

// The iTunes Search API sends no Access-Control-Allow-Origin header, so browser
// fetch() calls are blocked by CORS. Apple's documented workaround is JSONP.
function fetchJsonp<T>(url: URL): Promise<T> {
  return new Promise((resolve, reject) => {
    const callbackName = `__itunesJsonp${Date.now()}${Math.floor(Math.random() * 1e6)}`;
    const script = document.createElement('script');

    const cleanup = () => {
      delete (window as any)[callbackName];
      script.remove();
    };

    (window as any)[callbackName] = (data: T) => {
      cleanup();
      resolve(data);
    };

    url.searchParams.append('callback', callbackName);
    script.src = url.toString();
    script.onerror = () => {
      cleanup();
      reject(new Error('iTunes JSONP request failed'));
    };
    document.body.appendChild(script);
  });
}

async function fetchResults(url: URL): Promise<ITunesResult[]> {
  if (Platform.OS === 'web') {
    const data = await fetchJsonp<ITunesSearchResponse>(url);
    return data.results;
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`iTunes search failed: ${response.status}`);
  }
  const data: ITunesSearchResponse = await response.json();
  return data.results;
}

export async function searchItunes(term: string, entity: MediaKind, limit = 25) {
  for (const country of FALLBACK_COUNTRIES) {
    const url = buildUrl(term, entity, limit, country);
    const results = await fetchResults(url);
    if (results.length > 0) {
      return results;
    }
  }
  return [];
}
