import { useState } from 'react';

export const AETHERIS_LOGO_SRC = '/assets/aistudio/logo-B0NR-3F8_038b65d2.png';

export default function BrandLogo({ className = 'h-12 w-auto', alt = 'AETHERIS DEFI Logo' }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex items-center gap-2 select-none">
        <span className="font-display text-lg font-bold tracking-wider text-gold-gradient">
          AETHERIS DEFI
        </span>
      </div>
    );
  }

  return (
    <img
      src={AETHERIS_LOGO_SRC}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`object-contain select-none ${className}`}
    />
  );
}
