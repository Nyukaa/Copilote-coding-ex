# Epic 1 Research: Core Context Management and Visualization

This document details the research and design for implementing the core context management and visualization features as outlined in `BLUEPRINT.md`.

## 1. Required Components

### State (Zustand - `src/state/useApplicationStore.ts`)
- **`ContextItem` Interface:** The fundamental data structure for any piece of content entering the context window.
  ```typescript
  export interface ContextItem {
    id: string;
    type: 'system' | 'file' | 'message' | 'image';
    content: string;
    tokenCount: number;
    timestamp: number;
    source: string;
    compressible: boolean;
  }
  ```
- **`ApplicationState` Interface:** Defines the shape of our global state store.
  ```typescript
  export interface ApplicationState {
    maxTokens: number;
    contextItems: ContextItem[];
    compactionEvents: number;
  }
  ```
- **`ApplicationActions` Interface:** Defines the functions that can modify the state.
  ```typescript
  export interface ApplicationActions {
    addContextItem: (item: Omit<ContextItem, 'id' | 'timestamp' | 'tokenCount'>) => void;
    removeContextItem: (id: string) => void;
    compactContext: () => void;
  }
  ```
- **Selectors (Derived State):**
    - `currentTokens`: Calculates the sum of `tokenCount` for all items in `contextItems`.
    - `status`: Determines the performance state (`optimal`, `degraded`, `critical`) based on the `currentTokens` / `maxTokens` ratio.

### UI (React - `src/features/context-monitor/components`)
- **`ContextMonitor.tsx` (Container):** Subscribes to the `useApplicationStore` and passes state down to presentational components.
- **`ContextBar.tsx` (Presentational):** Visualizes `currentTokens` against `maxTokens` as a progress bar. Its color will change based on the `status` selector.
- **`ItemsList.tsx` (Presentational):** Renders the list of `contextItems`, showing details for each item and allowing for removal.
- **`App.tsx` (Layout):** The root component that will instantiate and position the `ContextMonitor`.

### Logic (TypeScript - `src/lib`)
- **`an-pr-token-estimator.ts`:** A utility module responsible for calculating the `tokenCount` for a given `ContextItem`. This is a critical dependency for the `addContextItem` action.

## 2. State Dependencies

The application's state is highly interconnected, flowing from the central Zustand store to the UI.

- **UI -> State:** The `ContextMonitor` and its children will be the primary consumers of the state.
  - `ContextBar` depends on `currentTokens`, `maxTokens`, and `status`.
  - `ItemsList` depends on the `contextItems` array.
- **State -> State (Derived):**
  - `currentTokens` is directly dependent on the `contextItems` array. Any change to this array (add, remove, compact) must trigger a recalculation.
  - `status` is dependent on `currentTokens` and `maxTokens`.
- **Actions -> State:**
  - `addContextItem` is the primary mutator of the `contextItems` array. It depends on the token estimator to calculate `tokenCount` before adding a new item.
  - `compactContext` modifies `contextItems` by removing items.
  - `removeContextItem` modifies `contextItems` by removing a specific item.

## 3. Edge Cases

- **Item Larger than `maxTokens`:** If a single `ContextItem`'s `tokenCount` exceeds `maxTokens`, the compaction algorithm will fail to make space. The `addContextItem` action should reject the item and potentially trigger a user notification.
- **Zero Compressible Items:** If the context is full of `compressible: false` items (like system prompts and files), the `compactContext` action will be unable to free any space. The new item will be rejected.
- **Rapid Additions:** Multiple `addContextItem` calls in quick succession could lead to race conditions if not handled properly. State updates should be atomic.
- **Empty `contextItems` Array:** All selectors (`currentTokens`, `status`) should handle this gracefully, returning `0` and `'optimal'` respectively.
- **Invalid Token Calculation:** If `an-pr-token-estimator.ts` fails or returns an invalid number, the `addContextItem` action should have error handling to prevent corrupting the state.

## 4. Token Calculation Logic

The token calculation will be encapsulated within the `addContextItem` action in `useApplicationStore.ts`.

1.  When `addContextItem` is called with a new item, it will first invoke the token estimator function from `src/lib/an-pr-token-estimator.ts`, passing the `content` of the item.
2.  The estimator function will return an integer representing the calculated `tokenCount`.
3.  This `tokenCount` is then assigned to the new `ContextItem` object.
4.  The action then proceeds to check if this new item can be added without exceeding `maxTokens`.

**Dependency:** This logic is critically dependent on the existence and accuracy of the `an-pr-token-estimator.ts` utility.

## 5. Compaction Algorithm Details

The compaction process is a core piece of business logic triggered by the `addContextItem` action when the context window is full.

1.  **Trigger:** Inside `addContextItem`, before adding the new item, check: `if (currentTokens + newItem.tokenCount > maxTokens)`.
2.  **Initiate Compaction:** If the condition is true, call the `compactContext(requiredSpace)` action, where `requiredSpace` is `newItem.tokenCount`.
3.  **Identify Candidates:** The `compactContext` action will filter the `contextItems` array to get a new array of all items where `compressible === true`.
4.  **Sort Candidates:** Sort the compressible items by `timestamp` in ascending order (oldest first).
5.  **Iterative Removal:** Loop through the sorted compressible items. In each iteration:
    - Remove the first item from the list.
    - Subtract its `tokenCount` from the `currentTokens`.
    - Check if there is now enough space for the new item: `if (maxTokens - currentTokens >= requiredSpace)`.
    - If there is enough space, break the loop.
6.  **Update State:**
    - Update the `contextItems` in the store with the new, smaller array.
    - Increment the `compactionEvents` counter.
7.  **Post-Compaction:** After `compactContext` completes, the `addContextItem` action can finally add the new item to the now-spacious `contextItems` array.
8.  **Notification:** A user notification should be triggered to inform them that compaction occurred. This can be a separate action or event.
