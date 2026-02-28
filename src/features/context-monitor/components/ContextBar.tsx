import React from 'react';

type Status = 'optimal' | 'degraded' | 'critical';

interface ContextBarProps {
  currentTokens: number;
  maxTokens: number;
  status: Status;
}

const statusColorMap: Record<Status, string> = {
  optimal: 'bg-green-500',
  degraded: 'bg-yellow-500',
  critical: 'bg-red-500',
};

export const ContextBar: React.FC<ContextBarProps> = ({
  currentTokens,
  maxTokens,
  status,
}) => {
  const widthPercentage = (currentTokens / maxTokens) * 100;

  return (
    <div className="w-full bg-gray-200 rounded-full h-8 dark:bg-gray-700">
      <div
        className={`h-8 rounded-full ${statusColorMap[status]}`}
        style={{ width: `${widthPercentage}%` }}
      >
        <span className="flex justify-center items-center h-full text-xs font-medium text-white">
          {currentTokens} / {maxTokens} Tokens
        </span>
      </div>
    </div>
  );
};
