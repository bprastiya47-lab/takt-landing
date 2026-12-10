import { useEffect, useState } from 'react';
import { detectOS, type DetectedOS } from '../lib/detectOS';
import { useI18n } from '../lib/i18n';
import {
  FALLBACK_RELEASE,
  RELEASES_PAGE_URL,
  WEB_APP_URL,
  fetchLatestRelease,
  formatReleaseDate,
  type ReleaseData,
} from '../lib/releases';
import {
  IconAndroid,
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconDownload,
  IconGlobe,
  IconWindows,
} from '../components/Icons';

interface DownloadProps {
  onOpenIosGuide: () => void;
}

type ShaCardKey = 'android' | 'windows' | null;

export function Download({ onOpenIosGuide }: DownloadProps) {
  const { locale, t } = useI18n();
  const [os] = useState<DetectedOS>(() => detectOS());
  const [release, setRelease] = useState<ReleaseData>(FALLBACK_RELEASE);
  const [loading, setLoading] = useState(true);
  const [openSha, setOpenSha] = useState<ShaCardKey>(null);
  const [copiedKey, setCopiedKey] = useState<ShaCardKey>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchLatestRelease(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setRelease(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, []);

  const handleCopySha = async (key: Exclude<ShaCardKey, null>, sha: string) => {
    try {
      await navigator.clipboard.writeText(sha);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const releaseDate = formatReleaseDate(release.publishedAt, locale);
  const releasesPage = release.htmlUrl || RELEASES_PAGE_URL;
  const androidUrl = release.android?.url || releasesPage;
  const windowsUrl = release.windows?.url || releasesPage;

  const isAndroidRec = os === 'android';
  const isWindowsRec = os === 'windows';
  const isWebRec = os === 'ios' || os === 'other';

  return (
    <section id="download" className="bg-[#0B0F0C] py-24 sm:py-32">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Heading & Live GitHub Release Metadata */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.035em] text-[#F4F7F4] [text-wrap:balance]">
              {t.download.title}
            </h2>
            <p className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#8E9890] sm:text-[18px]">
              {t.download.subtitle}
            </p>
          </div>

          {/* Clean unboxed release metadata */}
          <div className="flex items-center gap-2 font-mono text-[12px] tabular-nums text-[#8E9890]">
            <span>{t.download.latestLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#C4F135]">
              {release.version || FALLBACK_RELEASE.version}
            </span>
            {releaseDate && (
              <>
                <span aria-hidden="true">·</span>
                <span>{releaseDate}</span>
              </>
            )}
          </div>
        </div>

        {/* 3 Clean Platform Cards Side-by-Side */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* Card 1: ReFourX Android (APK) */}
          <article
            className={`flex flex-col justify-between rounded-[28px] border p-7 transition-colors sm:p-8 ${
              isAndroidRec
                ? 'border-[#C4F135]/35 bg-[#141815]'
                : 'border-[#F4F7F4]/[0.08] bg-[#121713]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F4F7F4]/[0.08] bg-[#0B0F0C] text-[#F4F7F4]">
                  <IconAndroid className="h-5 w-5" />
                </div>
                <span className="font-mono text-[12px] tabular-nums text-[#8E9890]">
                  {loading
                    ? t.download.loadingSize
                    : release.android?.sizeLabel || t.download.versionFallback}
                </span>
              </div>

              {isAndroidRec && (
                <p className="mt-6 text-[12px] font-semibold text-[#C4F135]">
                  {t.download.recommended}
                </p>
              )}

              <h3
                className={`${
                  isAndroidRec ? 'mt-1.5' : 'mt-6'
                } text-2xl font-semibold tracking-[-0.025em] text-[#F4F7F4]`}
              >
                {t.download.cards.android.name}
              </h3>
              <p className="mt-1 font-mono text-[12px] text-[#8E9890]">
                {release.android?.name || t.download.cards.android.format}
              </p>

              <p className="mt-4 text-[14px] leading-relaxed text-[#A7B0A9]">
                {t.download.cards.android.tagline}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#F4F7F4]/[0.07] pt-5 text-[13px] text-[#8E9890]">
                {t.download.cards.android.meta.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={androidUrl}
                download={release.android?.name}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-tactile inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold ${
                  isAndroidRec
                    ? 'bg-[#C4F135] text-[#0B0F0C] hover:bg-[#d2f755]'
                    : 'border border-[#F4F7F4]/[0.14] bg-[#F4F7F4]/[0.05] text-[#F4F7F4] hover:border-[#C4F135]/40 hover:bg-[#F4F7F4]/[0.09]'
                }`}
              >
                <IconDownload className="h-4 w-4" />
                <span>{t.download.cards.android.cta}</span>
              </a>

              <button
                type="button"
                onClick={() => setOpenSha((prev) => (prev === 'android' ? null : 'android'))}
                className="btn-tactile flex min-h-[36px] w-full items-center justify-center text-[12px] font-medium text-[#8E9890] hover:text-[#F4F7F4]"
              >
                {openSha === 'android' ? t.download.shaHide : t.download.shaShow}
              </button>

              {openSha === 'android' && (
                <div className="rounded-xl border border-[#F4F7F4]/[0.08] bg-[#0B0F0C] p-3">
                  {release.android?.sha256 ? (
                    <div className="flex items-start justify-between gap-2">
                      <code className="break-all font-mono text-[11px] leading-relaxed text-[#A7B0A9]">
                        {release.android.sha256}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopySha('android', release.android!.sha256!)}
                        className="btn-tactile inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#F4F7F4]/[0.12] px-2.5 py-1.5 text-[11px] font-medium text-[#F4F7F4] hover:bg-[#F4F7F4]/[0.06]"
                      >
                        {copiedKey === 'android' ? (
                          <>
                            <IconCheck className="h-3 w-3 text-[#C4F135]" />
                            <span>{t.download.shaCopied}</span>
                          </>
                        ) : (
                          <>
                            <IconCopy className="h-3 w-3" />
                            <span>{t.download.shaCopy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 text-[11px] leading-relaxed text-[#8E9890]">
                      <p>{t.download.shaFallback}</p>
                      <a
                        href={releasesPage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#C4F135] hover:underline"
                      >
                        <span>{t.download.shaOpenRelease}</span>
                        <IconArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </article>

          {/* Card 2: ReFourX Desktop (Windows .exe) */}
          <article
            className={`flex flex-col justify-between rounded-[28px] border p-7 transition-colors sm:p-8 ${
              isWindowsRec
                ? 'border-[#C4F135]/35 bg-[#141815]'
                : 'border-[#F4F7F4]/[0.08] bg-[#121713]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F4F7F4]/[0.08] bg-[#0B0F0C] text-[#F4F7F4]">
                  <IconWindows className="h-5 w-5" />
                </div>
                <span className="font-mono text-[12px] tabular-nums text-[#8E9890]">
                  {loading
                    ? t.download.loadingSize
                    : release.windows?.sizeLabel || t.download.versionFallback}
                </span>
              </div>

              {isWindowsRec && (
                <p className="mt-6 text-[12px] font-semibold text-[#C4F135]">
                  {t.download.recommended}
                </p>
              )}

              <h3
                className={`${
                  isWindowsRec ? 'mt-1.5' : 'mt-6'
                } text-2xl font-semibold tracking-[-0.025em] text-[#F4F7F4]`}
              >
                {t.download.cards.windows.name}
              </h3>
              <p className="mt-1 font-mono text-[12px] text-[#8E9890]">
                {release.windows?.name || t.download.cards.windows.format}
              </p>

              <p className="mt-4 text-[14px] leading-relaxed text-[#A7B0A9]">
                {t.download.cards.windows.tagline}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#F4F7F4]/[0.07] pt-5 text-[13px] text-[#8E9890]">
                {t.download.cards.windows.meta.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={windowsUrl}
                download={release.windows?.name}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-tactile inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold ${
                  isWindowsRec
                    ? 'bg-[#C4F135] text-[#0B0F0C] hover:bg-[#d2f755]'
                    : 'border border-[#F4F7F4]/[0.14] bg-[#F4F7F4]/[0.05] text-[#F4F7F4] hover:border-[#C4F135]/40 hover:bg-[#F4F7F4]/[0.09]'
                }`}
              >
                <IconDownload className="h-4 w-4" />
                <span>{t.download.cards.windows.cta}</span>
              </a>

              <button
                type="button"
                onClick={() => setOpenSha((prev) => (prev === 'windows' ? null : 'windows'))}
                className="btn-tactile flex min-h-[36px] w-full items-center justify-center text-[12px] font-medium text-[#8E9890] hover:text-[#F4F7F4]"
              >
                {openSha === 'windows' ? t.download.shaHide : t.download.shaShow}
              </button>

              {openSha === 'windows' && (
                <div className="rounded-xl border border-[#F4F7F4]/[0.08] bg-[#0B0F0C] p-3">
                  {release.windows?.sha256 ? (
                    <div className="flex items-start justify-between gap-2">
                      <code className="break-all font-mono text-[11px] leading-relaxed text-[#A7B0A9]">
                        {release.windows.sha256}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopySha('windows', release.windows!.sha256!)}
                        className="btn-tactile inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#F4F7F4]/[0.12] px-2.5 py-1.5 text-[11px] font-medium text-[#F4F7F4] hover:bg-[#F4F7F4]/[0.06]"
                      >
                        {copiedKey === 'windows' ? (
                          <>
                            <IconCheck className="h-3 w-3 text-[#C4F135]" />
                            <span>{t.download.shaCopied}</span>
                          </>
                        ) : (
                          <>
                            <IconCopy className="h-3 w-3" />
                            <span>{t.download.shaCopy}</span>
                          </>
                        )}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2 text-[11px] leading-relaxed text-[#8E9890]">
                      <p>{t.download.shaFallback}</p>
                      <a
                        href={releasesPage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[#C4F135] hover:underline"
                      >
                        <span>{t.download.shaOpenRelease}</span>
                        <IconArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  )}
                </div>
              )}
            </div>
          </article>

          {/* Card 3: ReFourX Web App (iPhone / Safari / Browser) */}
          <article
            className={`flex flex-col justify-between rounded-[28px] border p-7 transition-colors sm:p-8 ${
              isWebRec
                ? 'border-[#C4F135]/35 bg-[#141815]'
                : 'border-[#F4F7F4]/[0.08] bg-[#121713]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#F4F7F4]/[0.08] bg-[#0B0F0C] text-[#F4F7F4]">
                  <IconGlobe className="h-5 w-5" />
                </div>
                <span className="font-mono text-[12px] text-[#8E9890]">PWA · Instant</span>
              </div>

              {isWebRec && (
                <p className="mt-6 text-[12px] font-semibold text-[#C4F135]">
                  {t.download.recommended}
                </p>
              )}

              <h3
                className={`${
                  isWebRec ? 'mt-1.5' : 'mt-6'
                } text-2xl font-semibold tracking-[-0.025em] text-[#F4F7F4]`}
              >
                {t.download.cards.web.name}
              </h3>
              <p className="mt-1 font-mono text-[12px] text-[#8E9890]">
                {t.download.cards.web.format}
              </p>

              <p className="mt-4 text-[14px] leading-relaxed text-[#A7B0A9]">
                {t.download.cards.web.tagline}
              </p>

              <ul className="mt-5 space-y-2 border-t border-[#F4F7F4]/[0.07] pt-5 text-[13px] text-[#8E9890]">
                {t.download.cards.web.meta.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={WEB_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`btn-tactile inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[14px] font-bold ${
                  isWebRec
                    ? 'bg-[#C4F135] text-[#0B0F0C] hover:bg-[#d2f755]'
                    : 'border border-[#F4F7F4]/[0.14] bg-[#F4F7F4]/[0.05] text-[#F4F7F4] hover:border-[#C4F135]/40 hover:bg-[#F4F7F4]/[0.09]'
                }`}
              >
                <span>{t.download.cards.web.cta}</span>
                <IconArrowUpRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenIosGuide}
                className="btn-tactile flex min-h-[36px] w-full items-center justify-center text-[12px] font-medium text-[#8E9890] hover:text-[#F4F7F4]"
              >
                {t.download.cards.web.iosGuideCta}
              </button>
            </div>
          </article>
        </div>

        {/* Honest Verification Footer Note */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-[#F4F7F4]/[0.08] pt-6 sm:flex-row sm:items-center">
          <p className="max-w-3xl text-[13px] leading-relaxed text-[#8E9890]">
            {t.download.verificationNote}
          </p>
          <a
            href={releasesPage}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium whitespace-nowrap text-[#C4F135] hover:underline"
          >
            <span>{t.download.releasesLink}</span>
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
