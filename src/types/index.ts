// Type definitions for TypeScript support
// Can be used when migrating to TypeScript

export interface ImageFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: string;
  preview?: string;
  md5Hash?: string;
  perceptualHash?: string;
}

export interface DuplicateCluster {
  images: ImageFile[];
  similarity: number;
}

export interface Statistics {
  totalImages: number;
  duplicatesFound: number;
  wastedSpace: string;
  duplicateGroups: number;
}

export interface ImageAnalysisState {
  images: File[];
  processedImages: ImageFile[];
  duplicateClusters: DuplicateCluster[];
  statistics: Statistics | null;
  isAnalyzing: boolean;
  progress: number;
}
