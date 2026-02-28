# Epic 1: Core Context Management and Visualization - Task List

This file breaks down the implementation of Epic 1 into a series of atomic, developer-focused tasks.

## Phase 1: State Management (Zustand)

- **Task 1.1:** Create the directory structure for the state management, UI components, and utility libraries.
  - **Files to create:**
    - `src/state/`
    - `src/features/context-monitor/components/`
    - `src/lib/`

- **Task 1.2:** Implement a placeholder for the token estimator utility.
  - **File to create:** `src/lib/an-pr-token-estimator.ts`
  - **Details:** Create a function `calculateTokenCount(content: string): number` that returns a simple estimation (e.g., `Math.ceil(content.length / 4)`). This will be replaced with a more accurate implementation later.

- **Task 1.3:** Define the core state interfaces and initial store structure.
  - **File to create:** `src/state/useApplicationStore.ts`
  - **Details:**
    - Define and export `ContextItem`, `ApplicationState`, and `ApplicationActions` interfaces.
    - Set up the basic Zustand store (`create<ApplicationState & ApplicationActions>(...)`) with initial state values (`maxTokens: 8192`, `contextItems: []`, `compactionEvents: 0`).

- **Task 1.4:** Implement the `addContextItem` and `removeContextItem` actions.
  - **File to modify:** `src/state/useApplicationStore.ts`
  - **Details:**
    - Implement the `addContextItem` function. It should:
      - Take `Omit<ContextItem, 'id' | 'timestamp' | 'tokenCount'>` as an argument.
      - Call the `calculateTokenCount` utility.
      - Generate a unique `id` and `timestamp`.
      - Add the new `ContextItem` to the `contextItems` array.
      - **Note:** Defer the compaction logic for now.
    - Implement the `removeContextItem` function. It should filter the `contextItems` array to remove an item by its `id`.

- **Task 1.5:** Implement the derived state selectors (`currentTokens` and `status`).
  - **File to modify:** `src/state/useApplicationStore.ts`
  - **Details:**
    - The store hook should expose `currentTokens` (sum of `tokenCount` from all items).
    - The store hook should expose `status` ('optimal', 'degraded', 'critical') based on the `currentTokens` / `maxTokens` ratio.

- **Task 1.6:** Implement the `compactContext` action and integrate it into `addContextItem`.
  - **File to modify:** `src/state/useApplicationStore.ts`
  - **Details:**
    - Create the `compactContext` action, which identifies and removes the oldest `compressible` items until enough space is freed.
    - Modify `addContextItem` to check if a new item fits. If not, it should call `compactContext` before adding the new item.
    - The `addContextItem` action should reject items that are larger than `maxTokens`.

## Phase 2: UI Components (React)

- **Task 2.1:** Create the `ContextBar` presentational component.
  - **File to create:** `src/features/context-monitor/components/ContextBar.tsx`
  - **Details:**
    - The component should accept `currentTokens`, `maxTokens`, and `status` as props.
    - It should render a visual bar (e.g., a `<div>` with a percentage-based width).
    - The bar's color should change based on the `status` prop.

- **Task 2.2:** Create the `ItemsList` presentational component.
  - **File to create:** `src/features/context-monitor/components/ItemsList.tsx`
  - **Details:**
    - The component should accept `contextItems` and a `onRemoveItem` function as props.
    - It should map over the `contextItems` array and render details for each item (`id`, `type`, `source`, `tokenCount`).
    - Each item should have a "Remove" button that calls `onRemoveItem(item.id)`.

- **Task 2.3:** Create the `ContextMonitor` container component.
  - **File to create:** `src/features/context-monitor/components/ContextMonitor.tsx`
  - **Details:**
    - This component will subscribe to `useApplicationStore`.
    - It will retrieve `contextItems`, `currentTokens`, `maxTokens`, `status`, and `removeContextItem` from the store.
    - It will render `ContextBar` and `ItemsList`, passing the required state and actions as props.

- **Task 2.4:** Integrate the `ContextMonitor` into the main application layout.
  - **File to modify:** `src/App.tsx`
  - **Details:**
    - Import and render the `ContextMonitor` component within the main `App` layout.
    - Add some temporary buttons or controls to test adding and removing context items to verify functionality.
