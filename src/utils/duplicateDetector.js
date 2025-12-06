import { generateMD5Hash, generatePerceptualHash, calculateSimilarity } from './hashUtils';
import { resizeImage } from './imageProcessor';

/**
 * Process a single image and generate hashes
 */
export async function processImage(file) {
  try {
    const resized = await resizeImage(file, 256);

    const md5Hash = generateMD5Hash(resized.data);
    const perceptualHash = generatePerceptualHash(resized.data, resized.width, resized.height);

    return {
      id: crypto.randomUUID(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      md5Hash,
      perceptualHash,
      preview: URL.createObjectURL(file)
    };
  } catch (error) {
    console.error(`Error processing image ${file.name}:`, error);
    throw error;
  }
}

/**
 * Find duplicate images using hash comparison
 */
export function findDuplicates(images, similarityThreshold = 95) {
  const duplicateClusters = [];
  const processed = new Set();

  for (let i = 0; i < images.length; i++) {
    if (processed.has(i)) continue;

    const cluster = {
      images: [images[i]],
      similarity: 100
    };

    for (let j = i + 1; j < images.length; j++) {
      if (processed.has(j)) continue;

      if (images[i].md5Hash === images[j].md5Hash) {
        cluster.images.push(images[j]);
        processed.add(j);
      } else {
        const similarity = calculateSimilarity(
          images[i].perceptualHash,
          images[j].perceptualHash
        );

        if (similarity >= similarityThreshold) {
          cluster.images.push(images[j]);
          cluster.similarity = Math.min(cluster.similarity, similarity);
          processed.add(j);
        }
      }
    }

    if (cluster.images.length > 1) {
      duplicateClusters.push(cluster);
      processed.add(i);
    }
  }

  return duplicateClusters.sort((a, b) => b.images.length - a.images.length);
}

/**
 * Calculate statistics from processed images
 */
export function calculateStatistics(images, duplicateClusters) {
  const totalImages = images.length;
  let duplicatesFound = 0;
  let wastedSpaceBytes = 0;

  duplicateClusters.forEach(cluster => {
    duplicatesFound += cluster.images.length - 1;

    const sizes = cluster.images.map(img => img.size);
    const minSize = Math.min(...sizes);
    sizes.forEach(size => {
      wastedSpaceBytes += (size - minSize);
    });
  });

  const wastedSpaceMB = (wastedSpaceBytes / (1024 * 1024)).toFixed(2);

  return {
    totalImages,
    duplicatesFound,
    wastedSpace: `${wastedSpaceMB} MB`,
    duplicateGroups: duplicateClusters.length
  };
}
