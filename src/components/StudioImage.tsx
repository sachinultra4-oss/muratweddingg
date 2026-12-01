import { useState } from 'react';
import type { StudioPhoto } from '../config';

interface StudioImageProps {
  photo: StudioPhoto;
  eager?: boolean;
  className?: string;
}

export function StudioImage({
  photo,
  eager = false,
  className = '',
}: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={photo.alt}
        className={`flex h-full w-full items-center justify-center bg-[#F7F3EE] p-6 text-center text-sm text-[#111111]/60 ${className}`}
      >
        {photo.alt}
      </div>
    );
  }

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition: photo.objectPosition }}
      className={`h-full w-full object-cover ${photo.cropScaleClass ?? ''} ${className}`}
    />
  );
}
