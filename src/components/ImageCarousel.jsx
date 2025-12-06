import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Grid, List, X } from 'lucide-react';
import ImageCard from './ImageCard';

export default function ImageCarousel({ images, onImageSelect, selectedImages = [], onDeleteImage, viewMode = 'grid' }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isCarouselMode, setIsCarouselMode] = useState(false);
  const carouselRef = useRef(null);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    if (carouselRef.current && isCarouselMode) {
      const thumbnailElement = carouselRef.current.children[currentIndex];
      if (thumbnailElement) {
        thumbnailElement.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }
    }
  }, [currentIndex, isCarouselMode]);

  if (images.length === 0) return null;

  return (
    <div className="space-y-4">
      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsCarouselMode(false)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              !isCarouselMode
                ? 'gradient-primary text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Grid className="h-4 w-4" />
            Grid View
          </button>
          <button
            onClick={() => setIsCarouselMode(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
              isCarouselMode
                ? 'gradient-primary text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <List className="h-4 w-4" />
            Carousel View
          </button>
        </div>
      </div>

      {/* Carousel Mode */}
      {isCarouselMode ? (
        <div className="glass-effect rounded-2xl p-6 shadow-xl border border-white/20 animate-fadeIn">
          {/* Main Image Display */}
          <div className="relative mb-6">
            <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
              <img
                src={images[currentIndex].preview || images[currentIndex].url}
                alt={images[currentIndex].name}
                className="w-full h-full object-contain"
              />

              {/* Delete Button */}
              {onDeleteImage && (
                <button
                  onClick={() => onDeleteImage(images[currentIndex].id)}
                  className="absolute top-4 right-4 gradient-danger text-white p-3 rounded-full shadow-lg hover:shadow-2xl transform hover:scale-110 transition-all"
                  title="Delete this image"
                >
                  <X className="h-5 w-5" />
                </button>
              )}

              {/* Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={handlePrevious}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/70 transition-all shadow-xl"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-3 rounded-full hover:bg-black/70 transition-all shadow-xl"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}

              {/* Image Counter */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                {currentIndex + 1} / {images.length}
              </div>
            </div>

            {/* Image Info */}
            <div className="mt-4 p-4 bg-white rounded-xl shadow-md">
              <h3 className="font-semibold text-gray-800 truncate">{images[currentIndex].name}</h3>
              <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                {images[currentIndex].size && (
                  <span>{(images[currentIndex].size / 1024).toFixed(1)} KB</span>
                )}
                {images[currentIndex].width && images[currentIndex].height && (
                  <span>{images[currentIndex].width} × {images[currentIndex].height}</span>
                )}
              </div>
            </div>
          </div>

          {/* Thumbnail Strip - Uniform Square Thumbnails */}
          <div className="relative">
            <div
              ref={carouselRef}
              className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-purple-500 scrollbar-track-gray-200"
              style={{ scrollbarWidth: 'thin' }}
            >
              {images.map((image, index) => (
                <div
                  key={image.id}
                  onClick={() => handleThumbnailClick(index)}
                  className={`relative flex-shrink-0 cursor-pointer transition-all duration-300 ${
                    index === currentIndex
                      ? 'ring-4 ring-purple-500 scale-110 shadow-xl'
                      : 'opacity-60 hover:opacity-100 hover:scale-105'
                  }`}
                >
                  {/* Square Thumbnail Container - Fixed 76px */}
                  <div className="thumbnail-container rounded-lg overflow-hidden bg-gray-100 shadow-md">
                    <img
                      src={image.preview || image.url}
                      alt={image.name}
                      className="thumbnail-standard"
                      loading="lazy"
                    />
                  </div>
                  {onImageSelect && selectedImages.includes(image.id) && (
                    <div className="absolute inset-0 bg-purple-500/30 rounded-lg flex items-center justify-center">
                      <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Grid Mode - Fixed 76px × 76px uniform thumbnails */
        <div className="thumbnail-grid">
          {images.map((image) => (
            <div key={image.id} className="relative">
              <ImageCard
                image={image}
                isSelected={selectedImages.includes(image.id)}
                onSelect={onImageSelect}
              />
              {onDeleteImage && (
                <button
                  onClick={() => onDeleteImage(image.id)}
                  className="absolute top-2 left-2 bg-red-500/90 backdrop-blur-sm text-white p-2 rounded-full shadow-lg hover:bg-red-600 transform hover:scale-110 transition-all opacity-0 hover:opacity-100 group-hover:opacity-100"
                  title="Delete this image"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
