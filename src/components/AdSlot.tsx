import React from 'react';

interface AdSlotProps {
  slotId: 'top-leaderboard' | 'bottom-leaderboard';
  adLabel: string;
  developerComment: string;
}

export const AdSlot: React.FC<AdSlotProps> = ({
  slotId,
  adLabel,
  developerComment,
}) => {
  return (
    <aside
      aria-label={adLabel}
      data-ad-slot={slotId}
      className="no-print my-8 rounded-xl border border-dashed border-[#CBD5E1] bg-white px-4 py-3 flex flex-col items-center justify-center min-h-[108px] sm:min-h-[116px]"
    >
      {/* {developerComment} */}
      {/* Insert Google AdSense <ins class="adsbygoogle"> or Media.net tag inside this reserved-height container to guarantee 0 CLS */}
      <span className="text-[11px] font-medium tracking-wide text-[#64748B]">
        {adLabel}
      </span>
      <p className="text-xs text-[#94A3B8] text-center mt-1 max-w-xl">
        {developerComment}
      </p>
    </aside>
  );
};
