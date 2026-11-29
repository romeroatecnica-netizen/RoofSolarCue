import React, { useState } from 'react';
import { ChevronDown, Info } from 'lucide-react';
import { TranslationBundle } from '../lib/i18nTypes';

interface EditorialSeoSectionProps {
  t: TranslationBundle;
}

export const EditorialSeoSection: React.FC<EditorialSeoSectionProps> = ({ t }) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section
      id="guide"
      aria-labelledby="seo-guide-heading"
      className="no-print mt-10 space-y-8"
    >
      {/* Practical Engineering Guide */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7">
        <h2
          id="seo-guide-heading"
          className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight"
        >
          {t.guideTitle}
        </h2>
        <p className="text-sm text-[#475569] mt-1">{t.guideSubtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {t.guideArticles.map((article, idx) => (
            <article
              key={idx}
              className="border-t border-[#E2E8F0] pt-4"
            >
              <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                {article.title}
              </h3>
              <p className="text-sm text-[#475569] mt-2 leading-relaxed">
                {article.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Collapsible FAQ Accordion */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7">
        <h2 className="text-xl font-bold text-[#0F172A] tracking-tight mb-4">
          {t.faqTitle}
        </h2>
        <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {t.faqItems.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 py-3.5 text-start text-sm sm:text-base font-semibold text-[#0F172A] hover:text-[#1E40AF] transition-colors cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-[#475569] transition-transform duration-150 ${
                      isOpen ? 'rotate-180 text-[#1E40AF]' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="pb-4 text-sm text-[#475569] leading-relaxed max-w-3xl">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mandatory Transparent Disclaimer */}
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl p-4 sm:p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#1E40AF] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-sm font-bold text-[#0F172A]">{t.disclaimerTitle}</h3>
          <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
            {t.disclaimerText}
          </p>
        </div>
      </div>
    </section>
  );
};
