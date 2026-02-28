import React from 'react';
import useApplicationStore from "../../../state/useApplicationStore";
import { ContextBar } from './ContextBar';
import { ItemsList } from './ItemsList';

export const ContextMonitor: React.FC = () => {
  const { contextItems, currentTokens, maxTokens, status, removeContextItem } = useApplicationStore();

  return (
    <div>
      <ContextBar
        currentTokens={currentTokens}
        maxTokens={maxTokens}
        status={status}
      />
      <ItemsList
        contextItems={contextItems}
        onRemoveItem={removeContextItem}
      />
    </div>
  );
};
