import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[#f4f1e8] ring-[1.5px] ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          } ${isLightText ? 'ring-[var(--brand-gold)]/85 shadow-sm' : 'ring-[var(--brand-secondary)]/60'}`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          className={`inline-flex items-center justify-center rounded-full shrink-0 font-extrabold ${
            compact ? 'w-9 h-9 text-sm' : 'w-11 h-11 text-base'
          } ${
            isLightText
              ? 'bg-[#faf8f4] text-[var(--brand-dark)]'
              : 'bg-[var(--brand-dark)] text-white'
          }`}
          aria-hidden="true"
        >
          م
        </span>
      )}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-[15px]' : 'text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.14em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-[#d9cbb0]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
