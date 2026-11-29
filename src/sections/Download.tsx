import { useEffect, useState } from 'react';
import { detectOS, getOSDisplayName, type DetectedOS } from '../lib/detectOS';
import {
  FALLBACK_RELEASE,
  RELEASES_PAGE_URL,
  WEB_APP_URL,
  fetchLatestRelease,
  formatReleaseDate,
  type ReleaseData,
} from '../lib/releases';
import { useI18n } from '../lib/i18n';
import {
  IconAndroid,
  IconArrowUpRight,
  IconDownload,
  IconGlobePhone,
  IconShieldNote,
  IconWindows,
} from '../components/Icons';
import { IphoneGuideModal } from '../components/IphoneGuideModal';
import { MagneticButton } from '../components/MagneticButton';

export function Download() {
  const { t, locale } = useI18n();
  const [os] = useState<DetectedOS>(() => detectOS());
  const [release, setRelease] = useState<ReleaseData>(FALLBACK_RELEASE);
  const [loading, setLoading] = useState(true);
  const [iosModalOpen, setIosModalOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchLatestRelease(controller.signal).then((data) => {
      setRelease(data);
      setLoading(false);
    });
    return () => controller.abort();
  }, []);

  const androidAsset = release.android;
  const windowsAsset = release.windows;
  const releaseDate = formatReleaseDate(release.publishedAt, locale);

  const primaryAction = (() => {
    if (os === 'android') {
      return {
        label: androidAsset ? t.download.primaryLabels.android : t.download.fallbackLabel,
        href: androidAsset?.url || release.htmlUrl || RELEASES_PAGE_URL,
        meta: androidAsset
          ? [release.version, androidAsset.sizeLabel, releaseDate].filter(Boolean).join(' · ')
          : '',
        isExternal: !androidAsset,
        onClick: undefined as (() => void) | undefined,
      };
    }
    if (os === 'windows') {
      return {
        label: windowsAsset ? t.download.primaryLabels.windows : t.download.fallbackLabel,
        href: windowsAsset?.url || release.htmlUrl || RELEASES_PAGE_URL,
        meta: windowsAsset
          ? [release.version, windowsAsset.sizeLabel, releaseDate].filter(Boolean).join(' · ')
          : '',
        isExternal: !windowsAsset,
        onClick: undefined as (() => void) | undefined,
      };
    }
    if (os === 'ios') {
      return {
        label: t.download.primaryLabels.ios,
        href: undefined,
        meta: 'Safari · Web App',
        isExternal: false,
        onClick: () => setIosModalOpen(true),
      };
    }
    return {
      label: t.download.primaryLabels.other,
      href: WEB_APP_URL,
      meta: 'takt-music.vercel.app',
      isExternal: true,
      onClick: undefined as (() => void) | undefined,
    };
  })();

  const activeSha =
    os === 'android'
      ? androidAsset?.sha256
      : os === 'windows'
        ? windowsAsset?.sha256
        : undefined;

  return (
    <section id="download" className="relative bg-[#121A14] py-24 sm:py-32 lg:py-36">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-14">
        {/* Centered primary conversion block */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F432]">
            {t.download.eyebrow}
          </p>
          <h2 className="section-title mt-3 text-[#EDEBE3]">
            {t.download.headingLead}{' '}
            <span className="serif-accent text-[#C6F432]">{t.download.headingAccent}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#EDEBE3]/68">
            {t.download.subtext}
          </p>

          <div className="mt-8 flex flex-col items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EDEBE3]/55">
              {t.download.detectedPrefix}{' '}
              <span className="text-[#C6F432]">{getOSDisplayName(os)}</span>
            </span>

            {primaryAction.onClick ? (
              <MagneticButton
                onClick={primaryAction.onClick}
                cursorLabel={t.cursor.open}
                className="gap-2.5 rounded-full bg-[#C6F432] px-8 py-4 text-sm font-semibold text-[#0B0F0C] shadow-[0_18px_45px_-14px_rgba(198,244,50,0.45)] transition-colors hover:bg-[#d7fb60] sm:text-base"
              >
                <IconGlobePhone className="h-4 w-4" />
                <span>{primaryAction.label}</span>
              </MagneticButton>
            ) : (
              <MagneticButton
                href={primaryAction.href}
                target={primaryAction.isExternal ? '_blank' : undefined}
                rel={primaryAction.isExternal ? 'noopener noreferrer' : undefined}
                cursorLabel={t.cursor.download}
                className="gap-2.5 rounded-full bg-[#C6F432] px-8 py-4 text-sm font-semibold text-[#0B0F0C] shadow-[0_18px_45px_-14px_rgba(198,244,50,0.45)] transition-colors hover:bg-[#d7fb60] sm:text-base"
              >
                <IconDownload className="h-4 w-4" />
                <span>{primaryAction.label}</span>
              </MagneticButton>
            )}

            <p className="font-mono text-xs text-[#EDEBE3]/55">
              {loading ? t.download.loadingRelease : primaryAction.meta || t.download.fallbackLabel}
            </p>

            {activeSha && (
              <p className="max-w-full truncate rounded-full border border-[#EDEBE3]/12 bg-[#0B0F0C]/70 px-3.5 py-1 font-mono text-[10px] text-[#EDEBE3]/55">
                {t.download.checksumLabel}: {activeSha}
              </p>
            )}
          </div>
        </div>

        {/* 3 Platform Cards — distinct asymmetrical visual structure */}
        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Android Card */}
          <article
            className={`flex flex-col justify-between rounded-[28px] border p-6 sm:p-7 lg:col-span-4 ${
              os === 'android'
                ? 'border-[#C6F432]/55 bg-[#17221A]'
                : 'border-[#C6F432]/16 bg-[#0B0F0C]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6F432]/28 text-[#C6F432]">
                  <IconAndroid className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6F432]">
                  {t.download.cards.android.badge}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-medium text-[#EDEBE3]">
                {t.download.cards.android.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#EDEBE3]/65">
                {t.download.cards.android.desc}
              </p>

              {/* Release metadata */}
              {androidAsset && (
                <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-y border-[#EDEBE3]/10 py-3 font-mono text-[11px] text-[#EDEBE3]/65">
                  {release.version && (
                    <div>
                      <dt className="inline text-[#EDEBE3]/40">{t.download.versionLabel}: </dt>
                      <dd className="inline text-[#EDEBE3]">{release.version}</dd>
                    </div>
                  )}
                  {androidAsset.sizeLabel && (
                    <div>
                      <dt className="inline text-[#EDEBE3]/40">{t.download.sizeLabel}: </dt>
                      <dd className="inline text-[#EDEBE3]">{androidAsset.sizeLabel}</dd>
                    </div>
                  )}
                  {releaseDate && (
                    <div>
                      <dt className="inline text-[#EDEBE3]/40">{t.download.dateLabel}: </dt>
                      <dd className="inline text-[#EDEBE3]">{releaseDate}</dd>
                    </div>
                  )}
                </dl>
              )}

              {/* How to install APK mini-card */}
              <div className="mt-5 rounded-2xl border border-[#EDEBE3]/10 bg-[#121A14]/90 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6F432]">
                  {t.download.cards.android.guideTitle}
                </p>
                <ol className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#EDEBE3]/70">
                  {t.download.cards.android.guideSteps.map((step, i) => (
                    <li key={step} className="flex gap-2">
                      <span className="font-mono text-[#C6F432]">0{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 flex items-start gap-2 border-t border-[#EDEBE3]/10 pt-2.5 text-[11px] leading-relaxed text-[#EDEBE3]/55">
                  <IconShieldNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6F432]/80" />
                  <span>{t.download.cards.android.warning}</span>
                </p>
              </div>
            </div>

            <a
              href={androidAsset?.url || release.htmlUrl || RELEASES_PAGE_URL}
              target={androidAsset ? undefined : '_blank'}
              rel={androidAsset ? undefined : 'noopener noreferrer'}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C6F432]/40 bg-[#1E2B21]/70 px-5 py-3 text-xs font-semibold text-[#C6F432] transition-colors hover:bg-[#C6F432] hover:text-[#0B0F0C]"
            >
              <IconDownload className="h-3.5 w-3.5" />
              <span>{androidAsset ? t.download.cards.android.cta : t.download.fallbackLabel}</span>
            </a>
          </article>

          {/* Windows Card */}
          <article
            className={`flex flex-col justify-between rounded-[28px] border p-6 sm:p-7 lg:col-span-4 ${
              os === 'windows'
                ? 'border-[#C6F432]/55 bg-[#17221A]'
                : 'border-[#C6F432]/16 bg-[#0B0F0C]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6F432]/28 text-[#C6F432]">
                  <IconWindows className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6F432]">
                  {t.download.cards.windows.badge}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-medium text-[#EDEBE3]">
                {t.download.cards.windows.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#EDEBE3]/65">
                {t.download.cards.windows.desc}
              </p>

              {windowsAsset && (
                <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-y border-[#EDEBE3]/10 py-3 font-mono text-[11px] text-[#EDEBE3]/65">
                  {release.version && (
                    <div>
                      <dt className="inline text-[#EDEBE3]/40">{t.download.versionLabel}: </dt>
                      <dd className="inline text-[#EDEBE3]">{release.version}</dd>
                    </div>
                  )}
                  {windowsAsset.sizeLabel && (
                    <div>
                      <dt className="inline text-[#EDEBE3]/40">{t.download.sizeLabel}: </dt>
                      <dd className="inline text-[#EDEBE3]">{windowsAsset.sizeLabel}</dd>
                    </div>
                  )}
                  {releaseDate && (
                    <div>
                      <dt className="inline text-[#EDEBE3]/40">{t.download.dateLabel}: </dt>
                      <dd className="inline text-[#EDEBE3]">{releaseDate}</dd>
                    </div>
                  )}
                </dl>
              )}

              {/* SmartScreen note */}
              <div className="mt-5 rounded-2xl border border-[#EDEBE3]/10 bg-[#121A14]/90 p-4">
                <div className="flex items-center gap-2">
                  <IconShieldNote className="h-4 w-4 text-[#C6F432]" />
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6F432]">
                    {t.download.cards.windows.noteTitle}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#EDEBE3]/68">
                  {t.download.cards.windows.noteBody}
                </p>
              </div>
            </div>

            <a
              href={windowsAsset?.url || release.htmlUrl || RELEASES_PAGE_URL}
              target={windowsAsset ? undefined : '_blank'}
              rel={windowsAsset ? undefined : 'noopener noreferrer'}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C6F432]/40 bg-[#1E2B21]/70 px-5 py-3 text-xs font-semibold text-[#C6F432] transition-colors hover:bg-[#C6F432] hover:text-[#0B0F0C]"
            >
              <IconDownload className="h-3.5 w-3.5" />
              <span>{windowsAsset ? t.download.cards.windows.cta : t.download.fallbackLabel}</span>
            </a>
          </article>

          {/* iPhone / Web App Card */}
          <article
            className={`flex flex-col justify-between rounded-[28px] border p-6 sm:p-7 lg:col-span-4 ${
              os === 'ios'
                ? 'border-[#C6F432]/55 bg-[#17221A]'
                : 'border-[#C6F432]/16 bg-[#0B0F0C]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C6F432]/28 text-[#C6F432]">
                  <IconGlobePhone className="h-5 w-5" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6F432]">
                  {t.download.cards.ios.badge}
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-medium text-[#EDEBE3]">
                {t.download.cards.ios.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#EDEBE3]/65">
                {t.download.cards.ios.desc}
              </p>

              <div className="mt-5 rounded-2xl border border-[#EDEBE3]/10 bg-[#121A14]/90 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C6F432]">
                  SAFARI → BAGIKAN → LAYAR UTAMA
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#EDEBE3]/68">
                  {t.download.iosModal.subtext}
                </p>
                <button
                  type="button"
                  onClick={() => setIosModalOpen(true)}
                  className="mt-3 font-mono text-[11px] text-[#C6F432] underline decoration-[#C6F432]/40 underline-offset-4 hover:decoration-[#C6F432]"
                >
                  {t.download.cards.ios.guideBtn}
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              {os === 'ios' ? (
                <button
                  type="button"
                  onClick={() => setIosModalOpen(true)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C6F432]/40 bg-[#1E2B21]/70 px-5 py-3 text-xs font-semibold text-[#C6F432] transition-colors hover:bg-[#C6F432] hover:text-[#0B0F0C]"
                >
                  <span>{t.download.cards.ios.ctaIos}</span>
                </button>
              ) : (
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#C6F432]/40 bg-[#1E2B21]/70 px-5 py-3 text-xs font-semibold text-[#C6F432] transition-colors hover:bg-[#C6F432] hover:text-[#0B0F0C]"
                >
                  <span>{t.download.cards.ios.ctaBrowser}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        </div>
      </div>

      <IphoneGuideModal open={iosModalOpen} onClose={() => setIosModalOpen(false)} />
    </section>
  );
}
