import { useState } from 'react';
import logoIcon from '../../assets/logo.png';

export const AETHERIS_LOGO_SRC = '/assets/aistudio/logo-B0NR-3F8_038b65d2.png';

/**
 * BrandLogo
 * @param {string} className   - Tailwind classes for sizing
 * @param {string} alt         - Alt text
 * @param {'full'|'icon'} variant
 *   'full'  → public aistudio logo (default, expanded sidebar)
 *   'icon'  → src/assets/logo.png (collapsed sidebar icon)
 */
export default function BrandLogo({ className = 'h-12 w-auto', alt = 'AETHERIS DEFI Logo', variant = 'full' }) {
  const [imgError, setImgError] = useState(false);

  // Collapsed / icon mode — use local logo.png
  if (variant === 'icon') {
    return (
      <img
        src={logoIcon}
        alt={alt}
        className={`object-contain select-none ${className}`}
      />
    );
  }

  // Expanded mode — use public aistudio logo with fallback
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
