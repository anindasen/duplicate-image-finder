import { useState } from 'react';
import { ChevronLeft, ChevronRight, Trash2, Check, X, Info } from 'lucide-react';

export default function DuplicateComparison({ images, onDelete, similarity }) {
  const [currentIndices, setCurrentIndices] = useState([0, 1]);
  const [selectedForDeletion, setSelectedForDeletion] = useState(null);

  const handlePrevious = (position) => {
    setCurrentIndices(prev => {
      const newIndices = [...prev];
      newIndices[position] = prev[position] === 0 ? images.length - 1 : prev[position] - 1;
      return newIndices;
    });
  };

  const handleNext = (position) => {
    setCurrentIndices(prev => {
      const newIndices = [...prev];
      newIndices[position] = prev[position] === images.length - 1 ? 0 : prev[position] + 1;
      return newIndices;
    });
  };

  const handleDelete = (imageId, index) => {
    if (onDelete) {
      onDelete([imageId]);
      setSelectedForDeletion(null);

      // Adjust current indices if needed
      setCurrentIndices(prev => {
        const newIndices = prev.map(idx => {
          if (idx > index) return idx - 1;
          if (idx === index && idx > 0) return idx - 1;
          return idx;
        });
        return newIndices;
      });
    }
  };

  const getComparisonImages = () => {
    return currentIndices.map(idx => images[idx] || images[0]);
  };

  const comparisonImages = getComparisonImages();

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Info Banner */}
      <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
        <Info className="h-5 w-5 text-blue-600 flex-shrink-0" />
        <div className="flex-1">
          <p className="text-sm text-gray-700">
            <span className="font-semibold">Similarity: {(similarity * 100).toFixed(1)}%</span> -
            Compare images side-by-side and delete the ones you don't need
          </p>
        </div>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {comparisonImages.map((image, position) => (
          <div key={`${image.id}-${position}`} className="glass-effect rounded-2xl p-6 shadow-xl border border-white/20">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${position === 0 ? 'bg-blue-500' : 'bg-purple-500'}`} />
                <span className="font-semibold text-gray-700">Image {position + 1}</span>
                {currentIndices[position] === 0 && (
                  <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
                    Original
                  </span>
                )}
              </div>

              {selectedForDeletion === image.id ? (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(image.id, currentIndices[position])}
                    className="flex items-center gap-1 px-3 py-1.5 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all text-sm font-medium"
                  >
                    <Check className="h-4 w-4" />
                    Confirm
                  </button>
                  <button
                    onClick={() => setSelectedForDeletion(null)}
                    className="p-1.5 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300 transition-all"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setSelectedForDeletion(image.id)}
                  className="flex items-center gap-1 px-3 py-1.5 gradient-danger text-white rounded-lg hover:shadow-lg transform hover:scale-105 transition-all text-sm font-medium"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              )}
            </div>

            {/* Image Container */}
            <div className="relative group">
              <div className="aspect-square bg-gray-900 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={image.preview || image.url}
                  alt={image.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Navigation Arrows */}
              {images.length > 2 && (
                <>
                  <button
                    onClick={() => handlePrevious(position)}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => handleNext(position)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 backdrop-blur-sm text-white p-2 rounded-full hover:bg-black/70 transition-all opacity-0 group-hover:opacity-100"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              {/* Image Counter */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-medium">
                {currentIndices[position] + 1} / {images.length}
              </div>
            </div>

            {/* Image Details */}
            <div className="mt-4 p-3 bg-white rounded-lg">
              <p className="font-medium text-gray-800 truncate text-sm">{image.name}</p>
              <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
                {image.size && (
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    {(image.size / 1024).toFixed(1)} KB
                  </span>
                )}
                {image.width && image.height && (
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                    {image.width} × {image.height}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Thumbnail Strip for All Images */}
      <div className="glass-effect rounded-xl p-4 border border-white/20">
        <p className="text-sm font-medium text-gray-700 mb-3">All duplicates in this group:</p>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {images.map((image, index) => (
            <div
              key={image.id}
              className={`relative flex-shrink-0 cursor-pointer transition-all ${
                currentIndices.includes(index)
                  ? 'ring-4 ring-purple-500 scale-110'
                  : 'opacity-60 hover:opacity-100 hover:scale-105'
              }`}
              onClick={() => {
                // Replace the second comparison image with this one
                setCurrentIndices([currentIndices[0], index]);
              }}
            >
              <div className="thumbnail-container rounded-lg overflow-hidden bg-gray-100 shadow-md">
                <img
                  src={image.preview || image.url}
                  alt={image.name}
                  className="thumbnail-standard"
                />
              </div>
              {index === 0 && (
                <div className="absolute -top-1 -right-1 bg-green-500 text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                  1st
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
