import { FileImage, Copy, HardDrive, TrendingUp } from 'lucide-react';

export default function Statistics({ statistics }) {
  if (!statistics) return null;

  const stats = [
    {
      icon: FileImage,
      label: 'Total Images',
      value: statistics.totalImages || 0,
      gradient: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-50 to-blue-100',
      trend: null
    },
    {
      icon: Copy,
      label: 'Duplicates Found',
      value: statistics.duplicatesFound || 0,
      gradient: 'from-orange-500 to-orange-600',
      bgGradient: 'from-orange-50 to-orange-100',
      trend: statistics.duplicateGroups || 0,
      trendLabel: 'groups'
    },
    {
      icon: HardDrive,
      label: 'Wasted Space',
      value: statistics.wastedSpace || '0 MB',
      gradient: 'from-red-500 to-red-600',
      bgGradient: 'from-red-50 to-red-100',
      trend: null
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div
            key={index}
            className="glass-effect rounded-2xl shadow-lg p-6 border border-white/20 transform hover:scale-105 transition-all duration-300 modern-card animate-slideInUp"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.bgGradient} shadow-md`}>
                    <Icon className={`h-6 w-6 bg-gradient-to-br ${stat.gradient} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', backgroundClip: 'text' }} />
                  </div>
                </div>
                <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
                <p className="text-3xl font-bold bg-gradient-to-br from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  {stat.value}
                </p>
                {stat.trend !== null && (
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-500">
                    <TrendingUp className="h-3 w-3" />
                    <span>{stat.trend} {stat.trendLabel}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Decorative gradient bar */}
            <div className={`mt-4 h-1 rounded-full bg-gradient-to-r ${stat.gradient} opacity-50`} />
          </div>
        );
      })}
    </div>
  );
}
