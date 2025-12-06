import { Check, Image as ImageIcon } from 'lucide-react';

export default function ImageCard({ image, isSelected, onSelect }) {
  return (
    <div
      className={`relative group cursor-pointer rounded-xl overflow-hidden shadow-lg transition-all duration-300 hover:shadow-2xl transform hover:-translate-y-2 ${
        isSelected ? 'ring-4 ring-purple-500 scale-105' : ''
      }`}
      onClick={() => onSelect && onSelect(image.id)}
    >
      {/* Image Container - Fixed 76px × 76px */}
      <div className="thumbnail-container relative overflow-hidden bg-gray-100">
        <img
          src={image.preview || image.url}
          alt={image.name}
          className="thumbnail-standard transform group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-2 right-2 gradient-success rounded-full p-1.5 shadow-2xl animate-scaleIn">
          <Check className="h-4 w-4 text-white" />
        </div>
      )}

      {/* Not Selected Indicator */}
      {!isSelected && (
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full p-1.5 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="h-4 w-4 border-2 border-gray-400 rounded-full" />
        </div>
      )}

      {/* Info Overlay - Smaller text for 76px thumbnail */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
        <div className="flex items-start gap-1">
          <ImageIcon className="h-3 w-3 text-white/80 flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="text-white text-[10px] font-medium truncate">{image.name}</p>
            <div className="flex items-center gap-2 mt-0.5 text-[9px] text-white/80">
              {image.size && (
                <span>{(image.size / 1024).toFixed(1)} KB</span>
              )}
              {image.width && image.height && (
                <span>{image.width}×{image.height}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Shimmer Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
    </div>
  );
}
