import { useState, useCallback } from 'react';
import { processImage, findDuplicates, calculateStatistics } from '../utils/duplicateDetector';

export function useImageAnalysis() {
  const [images, setImages] = useState([]);
  const [processedImages, setProcessedImages] = useState([]);
  const [duplicateClusters, setDuplicateClusters] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);

  const addImages = useCallback((newFiles) => {
    const imageFiles = Array.from(newFiles).filter(file =>
      file.type.startsWith('image/')
    );

    setImages(prev => {
      const existingNames = new Set(prev.map(img => img.name));
      const uniqueFiles = imageFiles.filter(file => !existingNames.has(file.name));
      return [...prev, ...uniqueFiles];
    });
  }, []);

  const removeImages = useCallback((imageIds) => {
    setProcessedImages(prev => prev.filter(img => !imageIds.includes(img.id)));
    setImages(prev => {
      const removedNames = new Set(
        processedImages
          .filter(img => imageIds.includes(img.id))
          .map(img => img.name)
      );
      return prev.filter(img => !removedNames.has(img.name));
    });
  }, [processedImages]);

  const analyzeImages = useCallback(async (similarityThreshold = 95) => {
    if (images.length === 0) return;

    setIsAnalyzing(true);
    setProgress(0);

    try {
      const processed = [];
      const total = images.length;

      for (let i = 0; i < images.length; i++) {
        const processedImage = await processImage(images[i]);
        processed.push(processedImage);
        setProgress(Math.round(((i + 1) / total) * 100));
      }

      setProcessedImages(processed);

      const clusters = findDuplicates(processed, similarityThreshold);
      setDuplicateClusters(clusters);

      const stats = calculateStatistics(processed, clusters);
      setStatistics(stats);
    } catch (error) {
      console.error('Error analyzing images:', error);
    } finally {
      setIsAnalyzing(false);
      setProgress(0);
    }
  }, [images]);

  const reset = useCallback(() => {
    processedImages.forEach(img => {
      if (img.preview) {
        URL.revokeObjectURL(img.preview);
      }
    });

    setImages([]);
    setProcessedImages([]);
    setDuplicateClusters([]);
    setStatistics(null);
    setProgress(0);
  }, [processedImages]);

  return {
    images,
    processedImages,
    duplicateClusters,
    statistics,
    isAnalyzing,
    progress,
    addImages,
    removeImages,
    analyzeImages,
    reset
  };
}
