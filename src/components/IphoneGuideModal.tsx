import { useEffect, useRef } from 'react';
import { useI18n } from '../lib/i18n';
import { pauseLenis, resumeLenis } from '../lib/lenis';
import { WEB_APP_URL } from '../lib/releases';
import { IconArrowUpRight, IconClose, IconPhone, IconPlus, IconShareIos } from './Icons';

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

  const stepIcons = [IconPhone, IconShareIos, IconPlus];

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#000000]/82 p-4 backdrop-blur-md"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="ios-guide-title"
        className="relative max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/[0.1] bg-[#0B0B0D] p-6 sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-[#86868B]">
              {t.download.iosModal.eyebrow}
            </p>
            <h3
              id="ios-guide-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-3xl"
            >
              {t.download.iosModal.title}
            </h3>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.download.iosModal.close}
            className="btn-tactile flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-[#141416] text-[#F5F5F7] hover:border-white/[0.22]"
          >
            <IconClose className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#86868B]">
          {t.download.iosModal.subtext}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {t.download.iosModal.steps.map((step, idx) => {
            const StepIcon = stepIcons[idx] ?? IconPhone;
            return (
              <div
                key={step.num}
                className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#141416] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-[#86868B]">{step.num}</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-[#0B0B0D] text-[#F5F5F7]">
                    <StepIcon className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-5">
                  <p className="text-sm font-semibold text-[#F5F5F7]">{step.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#86868B]">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
          <span className="font-mono text-xs text-[#86868B]">klyxmusic.vercel.app</span>
          <a
            href={WEB_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F5F5F7] px-5 py-2.5 text-xs font-semibold text-[#000000] hover:bg-white"
          >
            <span>{t.download.iosModal.openWebApp}</span>
            <IconArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
