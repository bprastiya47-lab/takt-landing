import { useState } from 'react';
import { useI18n } from '../lib/i18n';
import { IconPlus } from '../components/Icons';

export function Faq() {
  const { t } = useI18n();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-[#0B0F0C] py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#C6F432]">
              {t.faq.eyebrow}
            </p>
            <h2 className="section-title mt-3 text-[#EDEBE3]">
              {t.faq.headingLead}{' '}
              <span className="serif-accent text-[#C6F432]">{t.faq.headingAccent}</span>
            </h2>
          </div>

          <div className="divide-y divide-[#C6F432]/14 border-y border-[#C6F432]/14 lg:col-span-8">
            {t.faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#C6F432]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#C6F432]/75">
                        0{idx + 1}
                      </span>
                      <span className="text-base font-medium text-[#EDEBE3] sm:text-lg">
                        {item.q}
                      </span>
                    </div>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EDEBE3]/15 text-[#C6F432] transition-transform duration-300 ${
                        isOpen ? 'rotate-45 border-[#C6F432]/50' : ''
                      }`}
                    >
                      <IconPlus className="h-4 w-4" />
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    hidden={!isOpen}
                    className="pb-6 pl-9 pr-4 text-sm leading-relaxed text-[#EDEBE3]/68 sm:text-base"
                  >
                    {item.a}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
