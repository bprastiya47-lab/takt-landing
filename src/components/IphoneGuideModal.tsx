import { useEffect, useRef } from 'react';
import { useI18n } from '../lib/i18n';
import { pauseLenis, resumeLenis } from '../lib/lenis';
import { WEB_APP_URL } from '../lib/releases';
import { IconArrowUpRight, IconClose, IconGlobePhone, IconPlus, IconShareIos } from './Icons';

interface IphoneGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function IphoneGuideModal({ open, onClose }: IphoneGuideModalProps) {
  const { t } = useI18n();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevFocused = document.activeElement as HTMLElement | null;
    pauseLenis();
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      resumeLenis();
      prevFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const stepIcons = [IconGlobePhone, IconShareIos, IconPlus];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#060907]/85 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ios-guide-title"
        className="stage-frame relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto bg-[#121A14] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C6F432]">
              {t.download.iosModal.eyebrow}
            </p>
            <h3
              id="ios-guide-title"
              className="mt-2 text-2xl font-medium tracking-tight text-[#EDEBE3] sm:text-3xl"
            >
              {t.download.iosModal.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.download.iosModal.close}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#EDEBE3]/18 text-[#EDEBE3] transition-colors hover:border-[#C6F432] hover:text-[#C6F432]"
          >
            <IconClose className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#EDEBE3]/68">
          {t.download.iosModal.subtext}
        </p>

        {/* 3 illustrated SVG steps */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {t.download.iosModal.steps.map((step, idx) => {
            const StepIcon = stepIcons[idx] ?? IconGlobePhone;
            return (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-[#C6F432]/16 bg-[#0B0F0C] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#C6F432]">{step.num}</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C6F432]/25 bg-[#1E2B21]/60 text-[#C6F432]">
                    <StepIcon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-5">
                  <p className="text-sm font-medium text-[#EDEBE3]">{step.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EDEBE3]/62">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#EDEBE3]/10 pt-5">
          <span className="font-mono text-xs text-[#EDEBE3]/50">takt-music.vercel.app</span>
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#C6F432] px-5 py-2.5 text-xs font-semibold text-[#0B0F0C] transition-colors hover:bg-[#d7fb60]"
          >
            <span>{t.download.iosModal.openWebApp}</span>
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
