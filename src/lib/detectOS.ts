export type DetectedOS = 'android' | 'windows' | 'ios' | 'other';

interface NavigatorUAData {
  platform?: string;
  mobile?: boolean;
}

export function detectOS(): DetectedOS {
  if (typeof navigator === 'undefined') return 'other';

  const uaData = (navigator as Navigator & { userAgentData?: NavigatorUAData }).userAgentData;
  const platform = (uaData?.platform || navigator.platform || '').toLowerCase();
  const ua = (navigator.userAgent || '').toLowerCase();

  if (platform.includes('android') || ua.includes('android')) {
    return 'android';
  }

  const isIPadOS =
    platform.includes('mac') && typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 1;
  if (/iphone|ipad|ipod/.test(ua) || platform.includes('ios') || isIPadOS) {
    return 'ios';
  }

  if (platform.includes('win') || ua.includes('windows')) {
    return 'windows';
  }

  return 'other';
}

export function getOSDisplayName(os: DetectedOS): string {
  switch (os) {
    case 'android':
      return 'Android';
    case 'windows':
      return 'Windows';
    case 'ios':
      return 'iPhone / iPad';
    default:
      return 'Web Browser';
  }
}
