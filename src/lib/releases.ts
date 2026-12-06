export const REPO_URL = 'https://github.com/bprastiya47-lab/klyx-music';
export const RELEASES_PAGE_URL = `${REPO_URL}/releases/latest`;
export const ISSUES_URL = `${REPO_URL}/issues`;
export const WEB_APP_URL = 'https://klyxmusic.vercel.app/';

const API_URL = 'https://api.github.com/repos/bprastiya47-lab/klyx-music/releases/latest';
const CACHE_KEY = 'klyx_latest_release_v7';
const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes

export interface ReleaseAssetInfo {
  name: string;
  url: string;
  sizeBytes: number;
  sizeLabel: string;
  sha256?: string;
}

export interface ReleaseData {
  version: string;
  publishedAt: string;
  htmlUrl: string;
  windows: ReleaseAssetInfo | null;
  android: ReleaseAssetInfo | null;
  isFallback: boolean;
}

interface GitHubAsset {
  name: string;
  browser_download_url: string;
  size: number;
  digest?: string | null;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
  body?: string;
  assets?: GitHubAsset[];
}

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

function extractShaFromBody(body: string | undefined, assetName: string): string | undefined {
  if (!body) return undefined;
  const escaped = assetName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(
    `([a-fA-F0-9]{64})[^\\n]*${escaped}|${escaped}[^\\n]*([a-fA-F0-9]{64})`,
    'i',
  );
  const match = body.match(pattern);
  return match?.[1] || match?.[2] || undefined;
}

function normalizeAsset(asset: GitHubAsset | undefined, body?: string): ReleaseAssetInfo | null {
  if (!asset) return null;
  const digestSha = asset.digest?.startsWith('sha256:')
    ? asset.digest.replace('sha256:', '')
    : undefined;
  const sha256 = digestSha || extractShaFromBody(body, asset.name);
  return {
    name: asset.name,
    url: asset.browser_download_url,
    sizeBytes: asset.size,
    sizeLabel: formatBytes(asset.size),
    sha256,
  };
}

export const FALLBACK_RELEASE: ReleaseData = {
  version: 'v7.0',
  publishedAt: '',
  htmlUrl: RELEASES_PAGE_URL,
  windows: null,
  android: null,
  isFallback: true,
};

export async function fetchLatestRelease(signal?: AbortSignal): Promise<ReleaseData> {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { timestamp: number; data: ReleaseData };
      if (Date.now() - parsed.timestamp < CACHE_TTL_MS && parsed.data) {
        return parsed.data;
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const res = await fetch(API_URL, {
      signal,
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });
    if (!res.ok) return FALLBACK_RELEASE;

    const json = (await res.json()) as GitHubReleaseResponse;
    const assets = Array.isArray(json.assets) ? json.assets : [];

    // Prioritize official KLYX-Setup-*.exe and KLYX-v*.apk, falling back to any .exe/.apk
    const exe =
      assets.find((a) => /^klyx-setup-.*\.exe$/i.test(a.name)) ??
      assets.find((a) => a.name.toLowerCase().endsWith('.exe'));
    const apk =
      assets.find((a) => /^klyx-v.*\.apk$/i.test(a.name)) ??
      assets.find((a) => a.name.toLowerCase().endsWith('.apk'));

    const data: ReleaseData = {
      version: json.tag_name || 'v7.0',
      publishedAt: json.published_at || '',
      htmlUrl: json.html_url || RELEASES_PAGE_URL,
      windows: normalizeAsset(exe, json.body),
      android: normalizeAsset(apk, json.body),
      isFallback: false,
    };

    try {
      window.sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ timestamp: Date.now(), data }),
      );
    } catch {
      // ignore storage quota errors
    }

    return data;
  } catch {
    return FALLBACK_RELEASE;
  }
}

export function formatReleaseDate(isoDate: string, locale: 'id' | 'en'): string {
  if (!isoDate) return '';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
