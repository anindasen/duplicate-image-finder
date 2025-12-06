import { useState } from 'react';
import { Trash2, ChevronDown, ChevronUp, Sparkles, AlertCircle, Grid, Columns } from 'lucide-react';
import ImageCard from './ImageCard';
import DuplicateComparison from './DuplicateComparison';

export default function DuplicateCluster({ cluster, groupNumber, onDeleteImages }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedImages, setSelectedImages] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'comparison'

  const handleImageSelect = (imageId) => {
    setSelectedImages(prev =>
      prev.includes(imageId)
        ? prev.filter(id => id !== imageId)
        : [...prev, imageId]
    );
  };

  const handleDelete = () => {
    if (selectedImages.length > 0 && onDeleteImages) {
      onDeleteImages(selectedImages);
      setSelectedImages([]);
    }
  };

  const handleSelectAll = () => {
    if (selectedImages.length === cluster.images.length) {
      setSelectedImages([]);
    } else {
      setSelectedImages(cluster.images.map(img => img.id));
    }
  };

  const handleKeepFirst = () => {
    const toDelete = cluster.images.slice(1).map(img => img.id);
    setSelectedImages(toDelete);
  };

  const similarityColor = cluster.similarity >= 100 ? 'text-red-600' :
                         cluster.similarity >= 95 ? 'text-orange-600' :
                         'text-yellow-600';

  const similarityBg = cluster.similarity >= 100 ? 'from-red-50 to-red-100' :
                       cluster.similarity >= 95 ? 'from-orange-50 to-orange-100' :
                       'from-yellow-50 to-yellow-100';

  return (
    <div className="glass-effect rounded-2xl shadow-xl overflow-hidden border border-white/20 modern-card">
      {/* Header */}
      <div
        className={`flex items-center justify-between p-6 cursor-pointer transition-all duration-300 ${
          isExpanded ? 'bg-gradient-to-r from-purple-50 to-blue-50' : 'hover:bg-gray-50'
        }`}
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-4">
          <button
            className="p-2 rounded-lg bg-white shadow-md hover:shadow-lg transition-all transform hover:scale-110"
            onClick={(e) => e.stopPropagation()}
          >
            {isExpanded ? (
              <ChevronUp className="h-5 w-5 text-purple-600" />
            ) : (
              <ChevronDown className="h-5 w-5 text-purple-600" />
            )}
          </button>

          <div className="flex items-center gap-3">
            <div className="gradient-primary p-2 rounded-lg shadow-lg">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-800">
                Group {groupNumber}
              </h3>
              <p className="text-sm text-gray-600">
                {cluster.images.length} duplicate image{cluster.images.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>

          {/* Similarity Badge */}
          <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${similarityBg} border border-white shadow-sm`}>
            <span className={`text-sm font-bold ${similarityColor}`}>
              {(cluster.similarity * 100).toFixed(1)}% match
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          {selectedImages.length > 0 && (
            <button
              onClick={handleDelete}
              className="flex items-center gap-2 gradient-danger text-white px-5 py-2.5 rounded-xl hover:shadow-lg transform hover:scale-105 transition-all font-medium"
            >
              <Trash2 className="h-4 w-4" />
              Delete ({selectedImages.length})
            </button>
          )}
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="p-6 bg-white/50 animate-slideInUp">
          {/* View Mode Toggle */}
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'grid'
                    ? 'gradient-primary text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Grid className="h-4 w-4" />
                Grid View
              </button>
              <button
                onClick={() => setViewMode('comparison')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                  viewMode === 'comparison'
                    ? 'gradient-primary text-white shadow-lg'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Columns className="h-4 w-4" />
                Compare
              </button>
            </div>
          </div>

          {/* Grid View */}
          {viewMode === 'grid' && (
            <>
              {/* Quick Actions */}
              <div className="mb-6 flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-200">
                <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0" />
                <p className="text-sm text-blue-800 flex-1">
                  Quick actions to help you manage duplicates
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={handleSelectAll}
                    className="px-4 py-2 text-sm font-medium text-blue-600 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-blue-200"
                  >
                    {selectedImages.length === cluster.images.length ? 'Deselect All' : 'Select All'}
                  </button>
                  <button
                    onClick={handleKeepFirst}
                    className="px-4 py-2 text-sm font-medium text-blue-600 bg-white rounded-lg hover:bg-blue-50 transition-colors border border-blue-200"
                  >
                    Keep First Only
                  </button>
                </div>
              </div>

              {/* Image Grid - Fixed 76px × 76px uniform thumbnails */}
              <div className="thumbnail-grid">
                {cluster.images.map((image, index) => (
                  <div key={image.id} className="relative">
                    <ImageCard
                      image={image}
                      isSelected={selectedImages.includes(image.id)}
                      onSelect={handleImageSelect}
                    />
                    {index === 0 && (
                      <div className="absolute -top-2 -left-2 z-10">
                        <div className="gradient-success px-3 py-1 rounded-full shadow-lg">
                          <span className="text-xs font-bold text-white">Original</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Selection Info */}
              {selectedImages.length > 0 && (
                <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl border border-purple-200 animate-fadeIn">
                  <p className="text-sm text-gray-700">
                    <span className="font-bold text-purple-600">{selectedImages.length}</span> image{selectedImages.length > 1 ? 's' : ''} selected for deletion
                  </p>
                </div>
              )}
            </>
          )}

          {/* Comparison View */}
          {viewMode === 'comparison' && (
            <DuplicateComparison
              images={cluster.images}
              onDelete={onDeleteImages}
              similarity={cluster.similarity}
            />
          )}
        </div>
      )}
    </div>
  );
}
