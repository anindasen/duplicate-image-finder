import { Loader2, Sparkles, Zap } from 'lucide-react';

export default function AnalysisPanel({ isAnalyzing, progress, onStartAnalysis, canAnalyze }) {
  return (
    <div className="glass-effect rounded-2xl shadow-xl p-8 border border-white/20">
      <div className="flex items-center gap-3 mb-6">
        <div className="gradient-primary p-2 rounded-lg">
          <Zap className="h-5 w-5 text-white" />
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          AI Analysis
        </h2>
      </div>

      {isAnalyzing ? (
        <div className="py-8 animate-fadeIn">
          <div className="flex flex-col items-center justify-center space-y-6">
            {/* Animated Loader */}
            <div className="relative">
              <div className="absolute inset-0 gradient-primary rounded-full blur-xl opacity-50 animate-pulse" />
              <div className="relative gradient-primary p-4 rounded-full">
                <Loader2 className="h-12 w-12 text-white animate-spin" />
              </div>
            </div>

            <div className="text-center space-y-2">
              <p className="text-xl font-semibold text-gray-800">Analyzing images...</p>
              <p className="text-sm text-gray-600">Using perceptual hashing and AI comparison</p>
            </div>

            {/* Modern Progress Bar */}
            {progress > 0 && (
              <div className="w-full max-w-md space-y-2 animate-slideInUp">
                <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                  <div
                    className="absolute inset-0 gradient-primary rounded-full transition-all duration-300 ease-out shadow-lg"
                    style={{ width: `${progress}%` }}
                  >
                    <div className="absolute inset-0 bg-white/30 animate-shimmer" />
                  </div>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600 font-medium">Progress</span>
                  <span className="font-bold text-purple-600">{progress}%</span>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <button
          onClick={onStartAnalysis}
          disabled={!canAnalyze}
          className={`w-full py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
            canAnalyze
              ? 'gradient-primary text-white hover:shadow-2xl transform hover:scale-105 active:scale-95'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <Sparkles className="h-6 w-6" />
          {canAnalyze ? 'Start Analysis' : 'Upload at least 2 images'}
        </button>
      )}

      {!isAnalyzing && canAnalyze && (
        <p className="mt-4 text-sm text-gray-600 text-center">
          Click to analyze {canAnalyze ? 'your images' : ''} for duplicates
        </p>
      )}
    </div>
  );
}
