# ROADMAP.md

This document outlines the high-level project plan, breaking the work into distinct epics.

## Project Epics

### Epic 1: Project Setup & Foundation
**Goal:** Initialize the project environment and establish the foundational architecture.
- **Tasks:**
    - Initialize Vite + React + TypeScript project.
    - Integrate and configure Tailwind CSS.
    - Set up ESLint, Prettier for code quality.
    - Create the folder structure as defined in `BLUEPRINT.md`.
    - Implement the main `App.tsx` layout component.

### Epic 2: Core State Management & Logic
**Goal:** Build the backbone of the application's state using Zustand.
- **Tasks:**
    - Define `ContextItem` and `ApplicationState` types.
    - Create the `useApplicationStore` Zustand store.
    - Implement the `addContextItem` action.
    - Implement the token calculation logic (`1 token ≈ 4 characters`).
    - Implement derived state selectors for `currentTokens` and `status`.

### Epic 3: Chat Interface
**Goal:** Develop a functional and interactive chat interface.
- **Tasks:**
    - Create `MessageList`, `Message`, and `ChatInput` components.
    - Connect the chat components to the Zustand store to display messages.
    - Implement the logic to add new user/assistant messages to the context via the `addContextItem` action.

### Epic 4: Context Monitor UI
**Goal:** Visualize the state of the context window in real-time.
- **Tasks:**
    - Create the `ContextMonitor` panel component.
    - Build the `ContextBar` component with segmented colors for different content types.
    - Build the `TokenCounter` display.
    - Build the `ContextItemsList` to show a detailed breakdown of items in context.
    - Implement the `PerformanceStatusIndicator`.
    - Ensure all parts of the monitor react to state changes.

### Epic 5: Content Integration
**Goal:** Allow users to add various types of content to the context.
- **Tasks:**
    - Implement UI for adding a system prompt.
    - Implement file attachment functionality (e.g., a button that simulates adding a file's content).
    - Implement a way to simulate adding images and their token cost.

### Epic 6: Compaction & Performance States
**Goal:** Implement the core context management logic.
- **Tasks:**
    - Implement the `compactContext` action in the Zustand store.
    - Trigger compaction automatically when the context limit is about to be exceeded.
    - Display a notification to the user when compaction occurs.
    - Ensure the UI correctly reflects the `degraded` and `critical` performance states based on token usage.

### Epic 7: Finalization & Polish
**Goal:** Refine the application, improve the user experience, and ensure quality.
- **Tasks:**
    - Add smooth animations for context bar changes.
    - Write unit and integration tests with Vitest and React Testing Library.
    - Review and improve accessibility (a11y).
    - Conduct a final design and UX review.
    - Prepare the `docs/STATE_MODEL.md` deliverable.
