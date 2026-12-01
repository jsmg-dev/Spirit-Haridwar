import { useState } from 'react';
import { Tent } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Spirit Desert Camp Haridwar',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[220px] bg-gradient-to-br from-[#1C2331] via-[#262E3D] to-[#151A24] flex flex-col items-center justify-center p-6 text-center text-[#E8E4DC]"
      >
        <Tent className="w-8 h-8 text-[#C9923B] mb-3" strokeWidth={1.5} />
        <p className="font-display text-lg font-medium tracking-wide">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
