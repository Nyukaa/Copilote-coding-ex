import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { calculateTokenCount } from '../lib/an-pr-token-estimator';

export interface ContextItem {
  id: string;
  type: 'system' | 'file' | 'message' | 'image';
  content: string;
  tokenCount: number;
  timestamp: number;
  source: string;
  compressible: boolean;
}

export interface ApplicationState {
  maxTokens: number;
  contextItems: ContextItem[];
  compactionEvents: number;
}

export interface ApplicationActions {
  addContextItem: (item: Omit<ContextItem, 'id' | 'timestamp' | 'tokenCount'>) => void;
  removeContextItem: (id: string) => void;
}

const useApplicationStore = create<ApplicationState & ApplicationActions>((set) => ({
  maxTokens: 8192,
  contextItems: [],
  compactionEvents: 0,
  addContextItem: (item) => {
    set((state) => {
      const newItemTokenCount = calculateTokenCount(item.content);

      if (newItemTokenCount > state.maxTokens) {
        console.error(`Item with source "${item.source}" is too large to be added.`);
        return state; // Reject item larger than maxTokens
      }

      const currentTokens = state.contextItems.reduce((sum, i) => sum + i.tokenCount, 0);
      let newContextItems = [...state.contextItems];
      let compactionEvents = state.compactionEvents;

      if (currentTokens + newItemTokenCount > state.maxTokens) {
        const tokensToFree = currentTokens + newItemTokenCount - state.maxTokens;
        
        const compressibleItems = newContextItems
          .filter((i) => i.compressible)
          .sort((a, b) => a.timestamp - b.timestamp);

        const itemsToRemove = new Set<string>();
        let freedTokens = 0;

        for (const compItem of compressibleItems) {
          if (freedTokens >= tokensToFree) break;
          itemsToRemove.add(compItem.id);
          freedTokens += compItem.tokenCount;
        }

        if (freedTokens < tokensToFree) {
            console.warn("Could not free enough tokens during compaction. Item not added.");
            return state; // Not enough space, reject the item
        }

        newContextItems = newContextItems.filter((i) => !itemsToRemove.has(i.id));
        if (itemsToRemove.size > 0) {
            compactionEvents += 1;
        }
      }

      const newItem: ContextItem = {
        ...item,
        id: nanoid(),
        timestamp: Date.now(),
        tokenCount: newItemTokenCount,
      };

      return {
        contextItems: [...newContextItems, newItem],
        compactionEvents,
      };
    });
  },
  removeContextItem: (id) =>
    set((state) => ({
      contextItems: state.contextItems.filter((item) => item.id !== id),
    })),
}));

export const useCurrentTokens = () => useApplicationStore((state) =>
  state.contextItems.reduce((sum, item) => sum + item.tokenCount, 0)
);

export const useStatus = () => {
  const currentTokens = useCurrentTokens();
  const maxTokens = useApplicationStore((state) => state.maxTokens);
  const usage = currentTokens / maxTokens;

  if (usage > 0.8) return 'critical';
  if (usage > 0.6) return 'degraded';
  return 'optimal';
};

export default useApplicationStore;
