import { useI18n } from '../lib/i18n';
import { scrollToTarget } from '../lib/lenis';
import { ISSUES_URL, RELEASES_PAGE_URL, REPO_URL, WEB_APP_URL } from '../lib/releases';
import { KlyxWordmark } from '../components/Icons';

interface FooterProps {
  onOpenIosGuide: () => void;
  onOpenMigration: () => void;
  onSelectEcosystem: (index: number) => void;
}

export function Footer({
  onOpenIosGuide,
  onOpenMigration,
  onSelectEcosystem,
}: FooterProps) {
  const { locale, toggleLocale, t } = useI18n();

  return (
    <footer className="border-t border-white/[0.08] bg-[#000000] text-[#86868B]">
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-16">
        {/* Honest Numbered Apple-Style Footnotes */}
        <div className="space-y-2.5 border-b border-white/[0.08] pb-8 text-[12px] leading-relaxed text-[#86868B]">
          {t.footer.footnotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>

        {/* Multi-Column Apple Directory */}
        <div className="grid grid-cols-2 gap-8 py-10 sm:grid-cols-3">
          {/* Column 1: Platform */}
          <div>
            <h3 className="text-[12px] font-semibold text-[#F5F5F7]">
              {t.footer.columns.platform.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToTarget('#download')}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.platform.android}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToTarget('#download')}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.platform.windows}
                </button>
              </li>
              <li>
                <a
                  href={WEB_APP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.platform.web}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenIosGuide}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.platform.iphoneGuide}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Ecosystem */}
          <div>
            <h3 className="text-[12px] font-semibold text-[#F5F5F7]">
              {t.footer.columns.ecosystem.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToTarget('#overview')}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.ecosystem.mobile}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToTarget('#overview')}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.ecosystem.desktop}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectEcosystem(2)}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.ecosystem.cam}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectEcosystem(1)}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.ecosystem.studio}
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Releases */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-[12px] font-semibold text-[#F5F5F7]">
              {t.footer.columns.trust.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              <li>
                <a
                  href={RELEASES_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.trust.releases}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenMigration}
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.trust.migration}
                </button>
              </li>
              <li>
                <a
                  href={ISSUES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.trust.issues}
                </a>
              </li>
              <li>
                <a
                  href={REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F5F5F7]"
                >
                  {t.footer.columns.trust.source}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Brand Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4">
            <KlyxWordmark className="h-[16px] w-auto opacity-90" />
            <span className="text-[12px] text-[#86868B]">{t.footer.copyright}</span>
          </div>

          <button
            type="button"
            onClick={toggleLocale}
            className="btn-tactile font-mono text-[11px] text-[#86868B] hover:text-[#F5F5F7]"
          >
            {locale === 'id' ? 'Indonesia · Switch to English' : 'English · Ganti ke Indonesia'}
          </button>
        </div>
      </div>
    </footer>
  );
}
