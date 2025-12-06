import ImageCard from './ImageCard';

export default function ImageGrid({ images, onImageSelect, selectedImages = [] }) {
  return (
    <div className="thumbnail-grid">
      {images.map((image) => (
        <ImageCard
          key={image.id}
          image={image}
          isSelected={selectedImages.includes(image.id)}
          onSelect={onImageSelect}
        />
      ))}
    </div>
  );
}
