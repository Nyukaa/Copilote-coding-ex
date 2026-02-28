# BLUEPRINT.md

This document outlines the technical architecture and design for the Context Window Visualizer application, aligning with the principles set forth in `CONSTITUTION.md`.

## 1. Technical Stack

As defined in the constitution, the technology stack is as follows:

- **UI Framework:** React (v18+)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Testing:** Vitest & React Testing Library
- **Build Tool:** Vite

## 2. Folder Structure

We will adopt a feature-based folder structure to co-locate related logic, promoting modularity and scalability.

```
/src
|-- /app                # Global setup, providers, and main App component
|   |-- main.tsx        # Entry point
|   |-- App.tsx         # Root component with layout
|   |-- styles.css      # Global styles and Tailwind @apply directives
|
|-- /components         # Shared, reusable, "dumb" UI components
|   |-- /ui             # Generic UI primitives (Button.tsx, Card.tsx, etc.)
|   |-- /icons          # SVG icon components
|
|-- /features           # Feature-specific modules
|   |-- /chat           # Chat interface functionality
|   |   |-- /components # React components for the chat (MessageList, ChatInput)
|   |   |-- useChat.ts  # Hooks and logic for chat interactions
|   |
|   |-- /context-monitor # Context monitoring panel functionality
|   |   |-- /components # React components for the monitor (ContextBar, ItemsList)
|   |
|   |-- /file-uploader  # File handling logic
|       |-- useFileUploader.ts
|
|-- /lib                # Shared utility functions (e.g., token calculation)
|   |--- an-pr-token-estimator.ts # Token estimation logic
|
|-- /state              # Global Zustand stores
|   |-- useApplicationStore.ts # Core application state store
|
|-- /types              # Global TypeScript type definitions
    |-- index.ts
```

## 3. State Model

The global application state will be managed by a single Zustand store (`useApplicationStore.ts`) as the single source of truth.

### `ContextItem` Structure
```typescript
export interface ContextItem {
  id: string; // Unique identifier (e.g., using nanoid)
  type: 'system' | 'file' | 'message' | 'image';
  content: string; // The actual text content or a reference
  tokenCount: number;
  timestamp: number; // Unix timestamp for chronological ordering
  source: string; // e.g., filename, "user", "assistant"
  compressible: boolean; // True for 'message' type, false otherwise
}
```

### `ApplicationState` Structure
```typescript
export interface ApplicationState {
  maxTokens: number; // Default: 128000
  contextItems: ContextItem[];
  compactionEvents: number; // Counter for compaction events

  // Derived state (selectors)
  // currentTokens: number;
  // status: 'optimal' | 'degraded' | 'critical';
}

export interface ApplicationActions {
  addContextItem: (item: Omit<ContextItem, 'id' | 'timestamp' | 'tokenCount'>) => void;
  removeContextItem: (id: string) => void;
  compactContext: () => void;
}
```
*Note: `currentTokens` and `status` will be implemented as selectors/derived state within the Zustand store to prevent data duplication and ensure they are always in sync with `contextItems`.*

## 4. Data Flow

The application follows a unidirectional data flow, consistent with React and Clean Architecture principles.

1.  **User Interaction:** A user action (e.g., sending a message, attaching a file) is triggered in a UI component.
2.  **Action Call:** The component calls a handler function from a feature hook (e.g., `useChat.ts`).
3.  **State Update:** The handler function calls an action from the Zustand store (e.g., `addContextItem`). This action contains the core business logic.
4.  **Logic Execution:** The Zustand action calculates the token count, creates a new `ContextItem`, and updates the `contextItems` array in the state. It also triggers the compaction logic if necessary.
5.  **State Propagation:** Zustand notifies subscribed components that the state has changed.
6.  **UI Re-render:** Components listening to the state (or specific parts of it) re-render with the new data, updating the UI (e.g., the context bar and message list).

## 5. Compaction Algorithm Logic

When adding a new item would cause `currentTokens` to exceed `maxTokens`:

1.  The `addContextItem` action will first check if the new item fits.
2.  If not, it will trigger the `compactContext` action.
3.  The `compactContext` action identifies all items where `compressible` is `true` (i.e., `message` types).
4.  It sorts these compressible items by `timestamp` in ascending order (oldest first).
5.  It removes items one by one from the beginning of the sorted list until there is enough space for the new item.
6.  It increments the `compactionEvents` counter.
7.  A notification should be displayed to the user detailing the compaction.

System prompts and files (`compressible: false`) are never removed.

## 6. Performance State Logic

The application's performance status is derived directly from the token count. This logic will be implemented as a selector in the Zustand store.

-   **`status` selector:**
    -   `const usage = currentTokens / maxTokens;`
    -   If `usage > 0.8`, return `'critical'`.
    -   If `usage > 0.6`, return `'degraded'`.
    -   Else, return `'optimal'`.

The UI will subscribe to this selector and update the color of the status indicator accordingly.

## 7. UI Architecture

The UI will be built with React functional components and styled with Tailwind CSS, following a container/presentational pattern.

-   **Container Components:** These are feature-level components that connect to the Zustand store and manage data fetching and state logic. They pass data and callbacks down to presentational components. (e.g., `ChatView.tsx`, `ContextMonitor.tsx`).
-   **Presentational Components:** These are "dumb" components that receive all data via props. They are responsible for rendering the UI and calling prop functions in response to user events. They do not have direct access to the global state. (e.g., `Message.tsx`, `ProgressBar.tsx`, `Button.tsx`).
-   **Layout:** The main `App.tsx` will define the overall page layout, such as the two-column view for the chat interface and the context monitor panel.
-   **Styling:** Tailwind CSS utility classes will be used directly in the JSX. Custom, reusable styles will be minimal and defined with `@apply` in `styles.css` where necessary. The `tailwind.config.js` file will be used for theme customizations (colors for context types, status indicators, etc.).
