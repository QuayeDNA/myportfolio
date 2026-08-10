import { useEffect, useState } from "react";

interface ImageWithFallbackProps {
  images: string[];
  alt: string;
  fallback: React.ReactNode;
  className?: string;
}

export function ImageWithFallback({ images, alt, fallback, className }: ImageWithFallbackProps) {
  const [index, setIndex] = useState(0);
  const [exhausted, setExhausted] = useState(false);

  useEffect(() => {
    setIndex(0);
    setExhausted(false);
  }, [images]);

  if (images.length === 0 || exhausted) {
    return <>{fallback}</>;
  }

  return (
    <img
      src={images[index]}
      alt={alt}
      className={className}
      onError={() => {
        if (index + 1 < images.length) {
          setIndex(index + 1);
        } else {
          setExhausted(true);
        }
      }}
    />
  );
}
