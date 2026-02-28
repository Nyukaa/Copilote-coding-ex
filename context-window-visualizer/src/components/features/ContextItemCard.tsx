import React from 'react';
import { ContextItem, useContextStore } from '../../stores/contextStore';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface ContextItemCardProps {
  item: ContextItem;
}

const typeColors = {
  prompt: 'border-purple-500',
  message: 'border-blue-500',
  file: 'border-green-500',
  image: 'border-yellow-500',
};

export const ContextItemCard: React.FC<ContextItemCardProps> = ({ item }) => {
  const { removeItem } = useContextStore();
  const borderColor = typeColors[item.type];

  return (
    <Card className={`mb-2 bg-gray-700 border-l-4 ${borderColor}`}>
      <div className="flex justify-between items-start">
        <div>
          <p className={`text-sm ${item.isCompacted ? 'text-yellow-400' : 'text-gray-400'}`}>
            {item.type} - {item.tokenCount} tokens
          </p>
          <p className="whitespace-pre-wrap">{item.content}</p>
        </div>
        <Button onClick={() => removeItem(item.id)} className="bg-red-500 hover:bg-red-700">
          X
        </Button>
      </div>
    </Card>
  );
};
