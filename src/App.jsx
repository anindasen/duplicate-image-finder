import { useState } from 'react';
import './App.css';
import UploadZone from './components/UploadZone';
import ImageCarousel from './components/ImageCarousel';
import AnalysisPanel from './components/AnalysisPanel';
import ResultsView from './components/ResultsView';
import Toast from './components/Toast';
import { processImage, findDuplicates, calculateStatistics } from './utils/duplicateDetector';
import { getImageDimensions } from './utils/imageProcessor';
import { useToast } from './hooks/useToast';
import { Sparkles, RotateCcw } from 'lucide-react';

function App() {
  const [images, setImages] = useState([]);
  const [processedImages, setProcessedImages] = useState([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [duplicateClusters, setDuplicateClusters] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [phase, setPhase] = useState('upload'); // upload, analyzed, results
  const { toasts, removeToast, success, error, info } = useToast();

  const handleFilesSelected = async (files) => {
    try {
      const newImages = await Promise.all(
        files.map(async (file) => {
          const dimensions = await getImageDimensions(file);
          return {
            id: crypto.randomUUID(),
            file,
            name: file.name,
            size: file.size,
            type: file.type,
            width: dimensions.width,
            height: dimensions.height,
            preview: URL.createObjectURL(file)
          };
        })
      );

      setImages(prev => [...prev, ...newImages]);
      setPhase('upload');
      success(`Added ${newImages.length} image${newImages.length > 1 ? 's' : ''} successfully`);
    } catch (err) {
      error('Failed to load some images. Please try again.');
      console.error(err);
    }
  };

  const handleStartAnalysis = async () => {
    if (images.length === 0) return;

    setIsAnalyzing(true);
    setAnalysisProgress(0);
    info('Starting analysis...');

    try {
      const processed = [];

      for (let i = 0; i < images.length; i++) {
        const processedImage = await processImage(images[i].file);
        processed.push({
          ...images[i],
          ...processedImage
        });

        setAnalysisProgress(Math.round(((i + 1) / images.length) * 100));
      }

      setProcessedImages(processed);

      const duplicates = findDuplicates(processed, 95);
      setDuplicateClusters(duplicates);

      const stats = calculateStatistics(processed, duplicates);
      setStatistics(stats);

      setPhase('results');

      if (duplicates.length > 0) {
        success(`Found ${stats.duplicatesFound} duplicate${stats.duplicatesFound > 1 ? 's' : ''} in ${duplicates.length} group${duplicates.length > 1 ? 's' : ''}`);
      } else {
        info('No duplicates found! All images are unique.');
      }
    } catch (err) {
      console.error('Analysis failed:', err);
      error('Failed to analyze images. Please try again.');
    } finally {
      setIsAnalyzing(false);
      setAnalysisProgress(0);
    }
  };

  const handleDeleteSingleImage = (imageId) => {
    handleDeleteImages([imageId]);
  };

  const handleDeleteImages = (imageIds) => {
    const idsToDelete = new Set(imageIds);

    setProcessedImages(prev => prev.filter(img => !idsToDelete.has(img.id)));
    setImages(prev => prev.filter(img => !idsToDelete.has(img.id)));

    const updatedDuplicates = duplicateClusters
      .map(cluster => ({
        ...cluster,
        images: cluster.images.filter(img => !idsToDelete.has(img.id))
      }))
      .filter(cluster => cluster.images.length > 1);

    setDuplicateClusters(updatedDuplicates);

    const updatedStats = calculateStatistics(
      processedImages.filter(img => !idsToDelete.has(img.id)),
      updatedDuplicates
    );
    setStatistics(updatedStats);

    imageIds.forEach(id => {
      const image = images.find(img => img.id === id);
      if (image?.preview) {
        URL.revokeObjectURL(image.preview);
      }
    });

    success(`Removed ${imageIds.length} image${imageIds.length > 1 ? 's' : ''}`);
  };

  const handleReset = () => {
    images.forEach(img => {
      if (img.preview) {
        URL.revokeObjectURL(img.preview);
      }
    });

    setImages([]);
    setProcessedImages([]);
    setDuplicateClusters([]);
    setStatistics(null);
    setPhase('upload');
    info('Reset complete. Ready for new images.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Toast Container */}
      <div className="toast-container">
        {toasts.map(toast => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Header with Gradient */}
      <header className="glass-effect shadow-lg sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between animate-fadeIn">
            <div className="flex items-center gap-3">
              <div className="gradient-primary p-2 rounded-xl shadow-lg">
                <Sparkles className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Duplicate Image Finder
                </h1>
                <p className="text-sm text-gray-600">Find and manage duplicate images with AI</p>
              </div>
            </div>
            {images.length > 0 && (
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white gradient-primary rounded-xl hover:shadow-lg transform hover:scale-105 transition-all"
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-8">
          {phase === 'upload' && (
            <div className="animate-fadeIn">
              <UploadZone onFilesSelected={handleFilesSelected} />

              {images.length > 0 && (
                <div className="space-y-6 mt-8 animate-slideInUp">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-gray-800">
                      Uploaded Images
                      <span className="ml-3 text-sm font-normal text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">
                        {images.length} image{images.length > 1 ? 's' : ''}
                      </span>
                    </h2>
                  </div>
                  <ImageCarousel
                    images={images}
                    onDeleteImage={handleDeleteSingleImage}
                  />
                </div>
              )}

              {images.length > 0 && (
                <div className="mt-8 animate-slideInUp" style={{ animationDelay: '0.1s' }}>
                  <AnalysisPanel
                    isAnalyzing={isAnalyzing}
                    progress={analysisProgress}
                    onStartAnalysis={handleStartAnalysis}
                    canAnalyze={images.length >= 2}
                  />
                </div>
              )}
            </div>
          )}

          {phase === 'results' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex items-center justify-between glass-effect p-6 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Analysis Results
                </h2>
                <button
                  onClick={() => setPhase('upload')}
                  className="px-6 py-3 text-sm font-medium text-white gradient-primary rounded-xl hover:shadow-lg transform hover:scale-105 transition-all"
                >
                  Upload More Images
                </button>
              </div>

              <ResultsView
                duplicateClusters={duplicateClusters}
                statistics={statistics}
                onDeleteImages={handleDeleteImages}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
