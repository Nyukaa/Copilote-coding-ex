import React from 'react';

interface ProgressBarProps {
  value: number;
  max: number;
  state: 'optimal' | 'degraded' | 'critical';
}

const stateColors = {
  optimal: 'bg-green-500',
  degraded: 'bg-yellow-500',
  critical: 'bg-red-500',
};

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, max, state }) => {
  const percentage = (value / max) * 100;
  const colorClass = stateColors[state];

  return (
    <div className="w-full bg-gray-200 rounded-full h-4 dark:bg-gray-700">
      <div
        className={`h-4 rounded-full ${colorClass}`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};
