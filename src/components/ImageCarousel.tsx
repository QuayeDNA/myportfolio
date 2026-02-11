import React, { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { LazyImage } from "./LazyImage";

interface ImageCarouselProps {
  images: string[];
  projectTitle: string;
  onClose?: () => void;
  showCloseButton?: boolean;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  images,
  projectTitle,
  onClose,
  showCloseButton = false,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (images.length === 0) {
    return (
      <div className="bg-gray-800 rounded-lg flex items-center justify-center h-64 text-gray-400">
        No images available
      </div>
    );
  }

  return (
    <div className="relative">
      {showCloseButton && onClose && (
        <button
          onClick={onClose}
          className="absolute top-2 right-2 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
        >
          <X size={20} />
        </button>
      )}

      {/* Main Image */}
      <div className="relative overflow-hidden rounded-lg bg-gray-900 h-48 sm:h-64 md:h-80 lg:h-96 flex items-center justify-center">
        <LazyImage
          src={images[currentIndex]}
          alt={`${projectTitle} screenshot ${currentIndex + 1}`}
          className="max-w-full max-h-full transition-transform duration-300 rounded-lg"
          objectFit="contain"
        />

        {/* Navigation Arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={goToPrevious}
              className="absolute left-1 sm:left-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 sm:p-3 rounded-full hover:bg-opacity-70 active:bg-opacity-80 transition-all touch-manipulation"
            >
              <ChevronLeft size={18} className="sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-1 sm:right-2 top-1/2 transform -translate-y-1/2 bg-black/50 text-white p-2 sm:p-3 rounded-full hover:bg-opacity-70 active:bg-opacity-80 transition-all touch-manipulation"
            >
              <ChevronRight size={18} className="sm:w-5 sm:h-5" />
            </button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className="absolute bottom-1 sm:bottom-2 right-1 sm:right-2 bg-black/50 text-white px-2 py-1 rounded text-xs sm:text-sm">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnail Navigation - Hidden on small mobile */}
      {images.length > 1 && (
        <div className="hidden sm:flex mt-3 space-x-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <button
              key={`thumbnail-${image}-${index}`}
              onClick={() => goToSlide(index)}
              className={`flex-shrink-0 w-12 sm:w-16 h-9 sm:h-12 rounded overflow-hidden border-2 transition-all ${
                index === currentIndex
                  ? "border-green-400 shadow-lg"
                  : "border-gray-600 hover:border-gray-400"
              }`}
            >
              <LazyImage
                src={image}
                alt={`Thumbnail ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Dot Indicators (for mobile) */}
      {images.length > 1 && (
        <div className="flex justify-center mt-4 space-x-3 sm:hidden">
          {images.map((image, index) => (
            <button
              key={`dot-${image.slice(-10)}-${index}`}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all touch-manipulation ${
                index === currentIndex
                  ? "bg-green-400 scale-125"
                  : "bg-gray-600 hover:bg-gray-400 active:bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
