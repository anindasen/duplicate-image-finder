import DuplicateCluster from './DuplicateCluster';
import Statistics from './Statistics';

export default function ResultsView({ duplicateClusters, statistics, onDeleteImages }) {
  if (!duplicateClusters || duplicateClusters.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No duplicates found</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Statistics statistics={statistics} />

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">Duplicate Groups</h2>
        {duplicateClusters.map((cluster, index) => (
          <DuplicateCluster
            key={index}
            cluster={cluster}
            groupNumber={index + 1}
            onDeleteImages={onDeleteImages}
          />
        ))}
      </div>
    </div>
  );
}
