export const REPO_URL = 'https://github.com/bprastiya47-lab/klyx-music';
export const RELEASES_PAGE_URL = 'https://github.com/bprastiya47-lab/klyx-music/releases/latest';
export const ISSUES_URL = 'https://github.com/bprastiya47-lab/klyx-music/issues';
export const API_URL = 'https://api.github.com/repos/bprastiya47-lab/klyx-music/releases/latest';
export const WEB_APP_URL = 'https://refourx.vercel.app/';

const CACHE_KEY = 'refourx_latest_release_v12';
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

function extractShaFromDigest(digest: string | null | undefined): string | undefined {
  if (!digest) return undefined;
  const trimmed = digest.trim();
  const prefixed = trimmed.match(/^sha256:([a-fA-F0-9]{64})$/i);
  if (prefixed?.[1]) return prefixed[1].toLowerCase();
  const raw = trimmed.match(/^([a-fA-F0-9]{64})$/);
  if (raw?.[1]) return raw[1].toLowerCase();
  return undefined;
}

function extractShaFromBody(
  body: string | undefined,
  assetName: string,
  platform: 'android' | 'windows',
): string | undefined {
  if (!body) return undefined;

  const escaped = assetName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const exactLinePattern = new RegExp(
    `([a-fA-F0-9]{64})[^\\n]*${escaped}|${escaped}[^\\n]*([a-fA-F0-9]{64})`,
    'i',
  );
  const exactMatch = body.match(exactLinePattern);
  if (exactMatch?.[1] || exactMatch?.[2]) {
    return (exactMatch[1] || exactMatch[2]).toLowerCase();
  }

  // Secondary check: match by extension or platform label near a 64-char SHA-256 hex digest
  const extHint = platform === 'android' ? '(?:\\.apk|android)' : '(?:\\.exe|windows|setup)';
  const loosePattern = new RegExp(
    `(?:${extHint})[^\\n]{0,80}?([a-fA-F0-9]{64})|([a-fA-F0-9]{64})[^\\n]{0,80}?(?:${extHint})`,
    'i',
  );
  const looseMatch = body.match(loosePattern);
  if (looseMatch?.[1] || looseMatch?.[2]) {
    return (looseMatch[1] || looseMatch[2]).toLowerCase();
  }

  return undefined;
}

function normalizeAsset(
  asset: GitHubAsset | undefined,
  platform: 'android' | 'windows',
  body?: string,
): ReleaseAssetInfo | null {
  if (!asset) return null;
  const digestSha = extractShaFromDigest(asset.digest);
  const sha256 = digestSha || extractShaFromBody(body, asset.name, platform);
  return {
    name: asset.name,
    url: asset.browser_download_url,
    sizeBytes: asset.size,
    sizeLabel: formatBytes(asset.size),
    sha256,
  };
}

function pickAndroidApk(assets: GitHubAsset[]): GitHubAsset | undefined {
  return (
    assets.find((a) => /^refourx-v.*\.apk$/i.test(a.name)) ??
    assets.find((a) => /refourx.*\.apk$/i.test(a.name)) ??
    assets.find((a) => /\.apk$/i.test(a.name))
  );
}

function pickWindowsExe(assets: GitHubAsset[]): GitHubAsset | undefined {
  return (
    assets.find((a) => /^refourx-setup-.*\.exe$/i.test(a.name)) ??
    assets.find((a) => /setup.*\.exe$/i.test(a.name)) ??
    assets.find((a) => /\.exe$/i.test(a.name))
  );
}

export const FALLBACK_RELEASE: ReleaseData = {
  version: 'v12.1',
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

    const apk = pickAndroidApk(assets);
    const exe = pickWindowsExe(assets);

    const data: ReleaseData = {
      version: json.tag_name || FALLBACK_RELEASE.version,
      publishedAt: json.published_at || '',
      htmlUrl: json.html_url || RELEASES_PAGE_URL,
      windows: normalizeAsset(exe, 'windows', json.body),
      android: normalizeAsset(apk, 'android', json.body),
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
