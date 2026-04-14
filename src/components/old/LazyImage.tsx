import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  placeholder?: string;
  onLoad?: () => void;
  onError?: () => void;
  priority?: boolean;
  sizes?: string;
  objectFit?: "cover" | "contain" | "fill" | "none";
}

export const LazyImage: React.FC<LazyImageProps> = ({
  src,
  alt,
  className = "",
  width,
  height,
  placeholder,
  onLoad,
  onError,
  priority = false,
  sizes = "100vw",
  objectFit = "cover",
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>("");

  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
    rootMargin: "50px",
  });

  // Generate WebP and fallback URLs
  const generateImageUrls = (originalSrc: string) => {
    const isExternal = originalSrc.startsWith("http");
    if (isExternal) {
      return {
        webp: originalSrc,
        fallback: originalSrc,
        original: originalSrc,
      };
    }

    // For local images, use lastIndexOf to correctly handle filenames with dots/spaces
    const lastDotIndex = originalSrc.lastIndexOf(".");
    if (lastDotIndex === -1) {
      return {
        webp: originalSrc,
        fallback: originalSrc,
        original: originalSrc,
      };
    }

    const baseUrl = originalSrc.substring(0, lastDotIndex);
    return {
      webp: `${baseUrl}.webp`,
      fallback: originalSrc,
      original: originalSrc,
    };
  };

  useEffect(() => {
    if (priority || inView) {
      const urls = generateImageUrls(src);
      setImageSrc(urls.original);
    }
  }, [src, inView, priority]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  const imageStyle = {
    opacity: isLoaded ? 1 : 0,
    transition: "opacity 0.3s ease-in-out",
    filter: isLoaded ? "none" : "blur(10px)",
  };

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {/* Placeholder/Skeleton */}
      {!isLoaded && !hasError && (
        <div
          className="absolute inset-0 bg-gray-700 animate-pulse"
          style={{
            aspectRatio: width && height ? `${width}/${height}` : undefined,
            background:
              placeholder ||
              "linear-gradient(90deg, #374151 25%, #4B5563 50%, #374151 75%)",
            backgroundSize: "200% 100%",
            animation: "shimmer 1.5s ease-in-out infinite",
          }}
        />
      )}

      {/* Main Image */}
      {(priority || inView) && imageSrc && (
        <picture>
          {/* WebP format for modern browsers */}
          <source
            srcSet={generateImageUrls(src).webp}
            type="image/webp"
            sizes={sizes}
          />
          {/* Fallback for older browsers */}
          <img
            src={imageSrc}
            alt={alt}
            width={width}
            height={height}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            onLoad={handleLoad}
            onError={handleError}
            style={imageStyle}
            className={`w-full h-full transition-all duration-300 ${
              objectFit === "contain" ? "object-contain" :
              objectFit === "fill" ? "object-fill" :
              objectFit === "none" ? "object-none" :
              "object-cover"
            } ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </picture>
      )}

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
          <div className="text-gray-400 text-center">
            <svg
              className="w-8 h-8 mx-auto mb-2"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z"
                clipRule="evenodd"
              />
            </svg>
            <p className="text-sm">Image failed to load</p>
          </div>
        </div>
      )}
    </div>
  );
};
