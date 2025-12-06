import CryptoJS from 'crypto-js';

/**
 * Generate MD5 hash from image data
 */
export function generateMD5Hash(imageData) {
  const wordArray = CryptoJS.lib.WordArray.create(imageData);
  return CryptoJS.MD5(wordArray).toString();
}

/**
 * Generate perceptual hash (simplified dhash implementation)
 * This creates a hash based on the visual content of the image
 */
export function generatePerceptualHash(imageData, width, height) {
  const blockSize = 8;
  const hashSize = blockSize + 1;

  const grayscale = [];
  for (let i = 0; i < imageData.length; i += 4) {
    const r = imageData[i];
    const g = imageData[i + 1];
    const b = imageData[i + 2];
    const gray = 0.299 * r + 0.587 * g + 0.114 * b;
    grayscale.push(gray);
  }

  let hash = '';
  for (let row = 0; row < blockSize; row++) {
    for (let col = 0; col < blockSize; col++) {
      const idx = row * width + col;
      const nextIdx = row * width + (col + 1);

      if (grayscale[idx] < grayscale[nextIdx]) {
        hash += '1';
      } else {
        hash += '0';
      }
    }
  }

  return hash;
}

/**
 * Calculate Hamming distance between two binary strings
 * Used to compare perceptual hashes
 */
export function hammingDistance(hash1, hash2) {
  if (hash1.length !== hash2.length) {
    throw new Error('Hashes must be the same length');
  }

  let distance = 0;
  for (let i = 0; i < hash1.length; i++) {
    if (hash1[i] !== hash2[i]) {
      distance++;
    }
  }

  return distance;
}

/**
 * Calculate similarity percentage between two hashes
 */
export function calculateSimilarity(hash1, hash2) {
  const distance = hammingDistance(hash1, hash2);
  const maxDistance = hash1.length;
  return ((maxDistance - distance) / maxDistance) * 100;
}
