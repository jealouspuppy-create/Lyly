import { useState } from 'react';
import { Building2, Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  variant?: 'default' | 'logo' | 'branch';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  variant = 'default',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    if (variant === 'logo') {
      return (
        <div className={`inline-flex items-center gap-2 font-bold text-[#004B8D] ${className}`}>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#004B8D] text-white text-sm font-extrabold">
            VB
          </span>
          <span className="tracking-tight text-lg whitespace-nowrap">VietinBank</span>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EEF4FB] via-[#F8FAFC] to-[#FCECEF] text-slate-600 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#004B8D]">
          {variant === 'branch' ? (
            <Building2 className="h-5 w-5" />
          ) : (
            <ImageIcon className="h-5 w-5" />
          )}
        </div>
        <span className="text-xs font-medium text-slate-600 line-clamp-2 max-w-[200px]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
