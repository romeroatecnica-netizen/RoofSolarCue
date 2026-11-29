import React, { useState } from 'react';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { buildAmazonEsAffiliateUrl } from '../config/site';
import { TranslationBundle } from '../lib/i18nTypes';

interface AffiliateShowcaseProps {
  t: TranslationBundle;
}

const PRODUCT_IMAGES: Record<string, string | undefined> = {
  'power-station': '/src/assets/images/product_power_station_1795930865892.jpg',
  'energy-meter': '/src/assets/images/product_energy_meter_1795930867110.jpg',
};

const ProductSvgMiniature: React.FC<{ id: string; title: string }> = ({ id, title }) => {
  if (id === 'foldable-solar') {
    return (
      <svg viewBox="0 0 240 160" role="img" aria-label={title} className="w-full h-full">
        <rect width="240" height="160" fill="#F1F5F9" />
        {/* Kickstand shadow */}
        <polygon points="48,132 192,132 204,142 36,142" fill="#CBD5E1" />
        {/* 4-panel foldable solar array */}
        <g transform="translate(36, 26)">
          {[0, 1, 2, 3].map((idx) => (
            <g key={idx} transform={`translate(${idx * 42}, 0)`}>
              <rect x="2" y="4" width="38" height="102" rx="3" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
              <rect x="5" y="8" width="32" height="94" rx="1.5" fill="#1E3A8A" />
              {/* Silicon cell busbars */}
              <line x1="5" y1="31" x2="37" y2="31" stroke="#60A5FA" strokeWidth="0.7" />
              <line x1="5" y1="55" x2="37" y2="55" stroke="#60A5FA" strokeWidth="0.7" />
              <line x1="5" y1="79" x2="37" y2="79" stroke="#60A5FA" strokeWidth="0.7" />
              <line x1="21" y1="8" x2="21" y2="102" stroke="#93C5FD" strokeWidth="0.6" />
            </g>
          ))}
        </g>
        <text x="120" y="149" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#1E40AF">
          220W MONOCRYSTALLINE · IP68
        </text>
      </svg>
    );
  }

  if (id === 'smart-thermostat') {
    return (
      <svg viewBox="0 0 240 160" role="img" aria-label={title} className="w-full h-full">
        <rect width="240" height="160" fill="#F1F5F9" />
        {/* Wall thermostat body */}
        <rect x="44" y="24" width="92" height="92" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        <rect x="56" y="36" width="68" height="52" rx="6" fill="#0F172A" />
        <text x="90" y="64" textAnchor="middle" fontSize="19" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#10B981">
          21.5°C
        </text>
        <text x="90" y="80" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fill="#94A3B8">
          SOLAR ECO ON
        </text>
        <circle cx="72" cy="102" r="4" fill="#E2E8F0" />
        <circle cx="108" cy="102" r="4" fill="#1E40AF" />
        {/* Smart relay companion */}
        <rect x="150" y="48" width="48" height="56" rx="8" fill="#FFFFFF" stroke="#1E40AF" strokeWidth="1.5" />
        <circle cx="174" cy="70" r="8" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="1.5" />
        <text x="174" y="94" textAnchor="middle" fontSize="8" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#334155">
          16A Wi-Fi
        </text>
        <text x="120" y="144" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#059669">
          HVAC &amp; SOLAR LOAD RELAY
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 160" role="img" aria-label={title} className="w-full h-full">
      <rect width="240" height="160" fill="#F1F5F9" />
      <rect x="64" y="34" width="112" height="86" rx="10" fill="#1E293B" />
      <rect x="84" y="52" width="72" height="32" rx="4" fill="#0F172A" />
      <text x="120" y="73" textAnchor="middle" fontSize="13" fontFamily="IBM Plex Mono, monospace" fontWeight="700" fill="#F59E0B">
        1024 Wh
      </text>
      <text x="120" y="142" textAnchor="middle" fontSize="10" fontFamily="IBM Plex Mono, monospace" fontWeight="600" fill="#334155">
        {title.slice(0, 26)}
      </text>
    </svg>
  );
};

export const AffiliateShowcase: React.FC<AffiliateShowcaseProps> = ({ t }) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="hardware"
      aria-labelledby="affiliate-heading"
      className="no-print mt-10 bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <h2 id="affiliate-heading" className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
            {t.affiliateTitle}
          </h2>
          <p className="text-sm text-[#475569] mt-1 max-w-2xl">{t.affiliateSubtitle}</p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg px-3 py-1.5">
          <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
          <span>Amazon.es · tag=bastelar-21</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {t.affiliateProducts.map((product) => {
          const imgSrc = PRODUCT_IMAGES[product.id];
          const useSvgFallback = !imgSrc || failedImages[product.id];
          const affiliateHref = buildAmazonEsAffiliateUrl(product.searchQuery, 'search');

          return (
            <article
              key={product.id}
              className="flex flex-col justify-between border border-[#E2E8F0] rounded-xl overflow-hidden bg-[#F8FAFC] hover:border-[#1E40AF]/40 transition-colors"
            >
              <div>
                {/* Product Thumbnail */}
                <div className="aspect-[4/3] w-full bg-white border-b border-[#E2E8F0] overflow-hidden relative">
                  {useSvgFallback ? (
                    <ProductSvgMiniature id={product.id} title={product.title} />
                  ) : (
                    <img
                      src={imgSrc}
                      alt={product.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [product.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>

                {/* Product Body */}
                <div className="p-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#475569] mb-1.5">
                    <span className="truncate font-medium">{product.category}</span>
                    <span className="font-mono-tabular font-bold text-[#0F172A] shrink-0">
                      {product.priceDisplay}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] leading-snug">
                    {product.title}
                  </h3>
                  <p className="text-xs text-[#475569] mt-1.5 leading-relaxed">
                    {product.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-1">
                <a
                  href={affiliateHref}
                  target="_blank"
                  rel="sponsored nofollow noopener"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] transition-colors whitespace-nowrap"
                >
                  <span>{product.ctaLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <p className="mt-4 text-xs text-[#64748B] leading-relaxed border-t border-[#E2E8F0] pt-3">
        {t.affiliateDisclosure}
      </p>
    </section>
  );
};
