import { create } from 'zustand';
import { calculateTokens } from '../lib/tokenUtils';

export type ContextItem = {
  id: string;
  type: 'prompt' | 'message' | 'file' | 'image';
  content: string;
  tokenCount: number;
  isCompacted?: boolean;
};

type PerformanceState = 'optimal' | 'degraded' | 'critical';

interface ContextState {
  items: ContextItem[];
  maxTokens: number;
  totalTokens: number;
  performanceState: PerformanceState;
  addItem: (item: Omit<ContextItem, 'id' | 'tokenCount' | 'isCompacted'>) => void;
  removeItem: (id: string) => void;
  setMaxTokens: (tokens: number) => void;
}

const getPerformanceState = (totalTokens: number, maxTokens: number): PerformanceState => {
  const usage = totalTokens / maxTokens;
  if (usage <= 0.75) return 'optimal';
  if (usage <= 0.9) return 'degraded';
  return 'critical';
};

export const useContextStore = create<ContextState>((set, get) => ({
  items: [],
  maxTokens: 8192,
  totalTokens: 0,
  performanceState: 'optimal',

  setMaxTokens: (tokens: number) => {
    const { totalTokens } = get();
    set({
      maxTokens: tokens,
      performanceState: getPerformanceState(totalTokens, tokens),
    });
  },

  removeItem: (id: string) => {
    set((state) => {
      const newItems = state.items.filter((item) => item.id !== id);
      const newTotalTokens = newItems.reduce((sum, item) => sum + item.tokenCount, 0);
      return {
        items: newItems,
        totalTokens: newTotalTokens,
        performanceState: getPerformanceState(newTotalTokens, state.maxTokens),
      };
    });
  },

  addItem: (item) => {
    const tokenCount = calculateTokens(item.content);
    const newItem: ContextItem = { ...item, id: Date.now().toString(), tokenCount };

    set((state) => {
      let newItems = [...state.items, newItem];
      let newTotalTokens = state.totalTokens + tokenCount;

      while (newTotalTokens > state.maxTokens) {
        const oldestMutableItemIndex = newItems.findIndex(i => i.type !== 'prompt');
        if (oldestMutableItemIndex === -1) {
          // No more items to compact, though in a real scenario we might block the addition.
          // For this simulation, we'll just have to accept being over budget.
          break;
        }

        const itemToCompact = newItems[oldestMutableItemIndex];
        const originalContent = itemToCompact.content;
        const compactedContent = `[Compacted] Original message was: "${originalContent.substring(0, 50)}..."`;
        const compactedTokenCount = calculateTokens(compactedContent);
        
        newItems[oldestMutableItemIndex] = {
          ...itemToCompact,
          content: compactedContent,
          tokenCount: compactedTokenCount,
          isCompacted: true,
        };
        
        newTotalTokens = newItems.reduce((sum, i) => sum + i.tokenCount, 0);
      }

      return {
        items: newItems,
        totalTokens: newTotalTokens,
        performanceState: getPerformanceState(newTotalTokens, state.maxTokens),
      };
    });
  },
}));
