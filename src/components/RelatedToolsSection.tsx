import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PARENT_SITE_URL, RELATED_TOOLS } from '../config/seo';
import { SupportedLang } from '../config/site';
import { LEGAL_TRANSLATIONS } from '../lib/legalTranslations';

interface RelatedToolsSectionProps {
  lang: SupportedLang;
}

export const RelatedToolsSection: React.FC<RelatedToolsSectionProps> = ({ lang }) => {
  const copy = LEGAL_TRANSLATIONS[lang].relatedTools;

  return (
    <section
      aria-labelledby="related-tools-heading"
      className="no-print mt-8 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
        <div>
          <h2
            id="related-tools-heading"
            className="text-lg font-bold text-[#0F172A] tracking-tight"
          >
            {copy.heading}
          </h2>
          <p className="text-xs sm:text-sm text-[#475569] mt-0.5">{copy.subtitle}</p>
        </div>
        {RELATED_TOOLS.length > 0 && (
          <a
            href={PARENT_SITE_URL}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline whitespace-nowrap"
          >
            <span>{copy.catalogCardCta}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        )}
      </div>

      {RELATED_TOOLS.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RELATED_TOOLS.map((tool) => (
            <a
              key={tool.slug}
              href={tool.url}
              className="group flex flex-col justify-between p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E40AF] transition-colors"
            >
              <div>
                <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#1E40AF] transition-colors">
                  {tool.name}
                </h3>
                <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                <span>{copy.openToolLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      ) : (
        <a
          href={PARENT_SITE_URL}
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1E40AF] transition-colors"
        >
          <div className="max-w-2xl">
            <h3 className="text-sm font-bold text-[#0F172A] group-hover:text-[#1E40AF] transition-colors">
              {copy.catalogCardTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
              {copy.catalogCardBody}
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#1E40AF] bg-white border border-[#CBD5E1] group-hover:border-[#1E40AF] transition-colors whitespace-nowrap shrink-0 self-start sm:self-center">
            <span>{copy.catalogCardCta}</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
        </a>
      )}
    </section>
  );
};
