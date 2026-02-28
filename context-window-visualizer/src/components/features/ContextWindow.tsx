import React from 'react';
import { useContextStore } from '../../stores/contextStore';
import { ContextItemCard } from './ContextItemCard';

export const ContextWindow: React.FC = () => {
  const { items } = useContextStore();

  return (
    <div className="p-4 bg-gray-800 rounded-lg h-full overflow-y-auto">
      {items.map((item) => (
        <ContextItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};
