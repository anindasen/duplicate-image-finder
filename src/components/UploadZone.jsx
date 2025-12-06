import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Image, Sparkles } from 'lucide-react';

export default function UploadZone({ onFilesSelected }) {
  const onDrop = useCallback((acceptedFiles) => {
    const imageFiles = acceptedFiles.filter(file => file.type.startsWith('image/'));
    if (onFilesSelected) {
      onFilesSelected(imageFiles);
    }
  }, [onFilesSelected]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.bmp']
    },
    multiple: true
  });

  return (
    <div
      {...getRootProps()}
      className={`relative border-2 border-dashed rounded-2xl p-16 text-center cursor-pointer transition-all duration-300 overflow-hidden group ${
        isDragActive
          ? 'border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50 scale-105 shadow-2xl'
          : 'border-gray-300 hover:border-purple-400 hover:shadow-xl glass-effect'
      }`}
    >
      <input {...getInputProps()} />

      {/* Animated Background Effect */}
      <div className={`absolute inset-0 bg-gradient-to-br from-purple-400/10 to-blue-400/10 transition-opacity duration-300 ${
        isDragActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
      }`} />

      {/* Content */}
      <div className="relative z-10">
        {isDragActive ? (
          <div className="animate-scaleIn">
            <div className="gradient-primary p-4 rounded-full mx-auto w-20 h-20 flex items-center justify-center mb-6 animate-pulse shadow-2xl">
              <Sparkles className="h-10 w-10 text-white" />
            </div>
            <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Drop the images here!
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Release to upload
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="relative">
              <div className="gradient-primary p-4 rounded-full mx-auto w-20 h-20 flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform">
                <Upload className="h-10 w-10 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 gradient-success p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Image className="h-4 w-4 text-white" />
              </div>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-800 mb-2">
                Drag & drop your images
              </p>
              <p className="text-lg text-gray-600 mb-4">
                or <span className="text-purple-600 font-semibold">click to browse</span>
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 flex-wrap">
                <span className="px-3 py-1 bg-white rounded-full shadow-sm">PNG</span>
                <span className="px-3 py-1 bg-white rounded-full shadow-sm">JPG</span>
                <span className="px-3 py-1 bg-white rounded-full shadow-sm">JPEG</span>
                <span className="px-3 py-1 bg-white rounded-full shadow-sm">GIF</span>
                <span className="px-3 py-1 bg-white rounded-full shadow-sm">WebP</span>
                <span className="px-3 py-1 bg-white rounded-full shadow-sm">BMP</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-purple-200 rounded-full filter blur-3xl opacity-20 -translate-x-1/2 -translate-y-1/2 group-hover:opacity-30 transition-opacity" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-200 rounded-full filter blur-3xl opacity-20 translate-x-1/2 translate-y-1/2 group-hover:opacity-30 transition-opacity" />
    </div>
  );
}
