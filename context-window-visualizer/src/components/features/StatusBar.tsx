import React from 'react';
import { useContextStore } from '../../stores/contextStore';
import { ProgressBar } from '../ui/ProgressBar';
import { Input } from '../ui/Input';

export const StatusBar: React.FC = () => {
  const { totalTokens, maxTokens, performanceState, setMaxTokens } = useContextStore();

  return (
    <div className="p-4 bg-gray-800 rounded-lg">
      <div className="flex justify-between items-center">
        <span className="font-bold">Context Usage:</span>
        <span>{totalTokens} / {maxTokens} Tokens</span>
      </div>
      <div className="mt-2">
        <ProgressBar value={totalTokens} max={maxTokens} state={performanceState} />
      </div>
      <div className="mt-4">
        <label className="block text-sm font-medium">Max Tokens</label>
        <Input
          type="number"
          value={maxTokens}
          onChange={(e) => setMaxTokens(Number(e.target.value))}
          className="mt-1 text-black"
        />
      </div>
    </div>
  );
};
