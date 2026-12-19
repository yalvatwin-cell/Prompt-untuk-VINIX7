import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#EFF4FF] ${className}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onError={() => setFailed(true)}
          className={`h-full w-full scale-[1.03] object-cover object-center ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#EFF4FF] to-[#E2E8F0] p-6 text-center text-[#001A53]">
          <ImageIcon className="h-8 w-8 opacity-60" />
          <span className="max-w-xs text-[13px] font-medium opacity-75">{alt}</span>
        </div>
      )}
    </div>
  );
}
