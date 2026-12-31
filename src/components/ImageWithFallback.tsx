import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E7ECE8] via-[#DCE4DE] to-[#CFD9D2] p-6 text-center dark:from-[#1A2421] dark:via-[#161F1C] dark:to-[#121A17] ${containerClassName}`}
      >
        <BookOpen className="h-8 w-8 text-[#1D6A5F]/60 dark:text-[#55A99B]/60" strokeWidth={1.5} />
        <span className="mt-2 font-display text-sm text-[#52625B] dark:text-[#9AA9A2]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EAEFEA] dark:bg-[#192320] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className={className}
      />
    </div>
  );
};
