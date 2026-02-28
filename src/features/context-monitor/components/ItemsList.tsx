import React from 'react';

type ContextItem = {
  id: string;
  type: 'manual' | 'file' | 'symbol';
  source: string;
  tokenCount: number;
};

type ItemsListProps = {
  contextItems: ContextItem[];
  onRemoveItem: (id: string) => void;
};

export const ItemsList: React.FC<ItemsListProps> = ({ contextItems, onRemoveItem }) => {
  return (
    <div className="divide-y divide-gray-200">
      {contextItems.map((item) => (
        <div key={item.id} className="p-4 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-semibold">{item.source}</span>
            <span className="text-sm text-gray-500">
              ID: {item.id} | Type: {item.type} | Tokens: {item.tokenCount}
            </span>
          </div>
          <button
            onClick={() => onRemoveItem(item.id)}
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};
