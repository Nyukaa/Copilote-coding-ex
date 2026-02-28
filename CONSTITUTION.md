# Context Window Visualizer: CONSTITUTION.md

This document outlines the guiding principles, architectural decisions, and technical standards for the **Context Window Visualizer** application. Adherence to these principles is crucial for maintaining a clean, scalable, and maintainable codebase.

## 1. Core Philosophy

- **Clarity and Simplicity:** Code should be easy to read, understand, and reason about. We prefer simple solutions over complex ones.
- **Developer Experience:** We strive for a smooth and productive development environment with fast feedback loops.
- **User-Centric:** The primary goal is to provide a seamless, intuitive, and valuable experience for the end-user.

## 2. Technology Stack

The application is a single-page application (SPA) with no backend.

- **UI Framework:** **React** (v18+)
- **Language:** **TypeScript**
- **Styling:** **Tailwind CSS**
- **State Management:** **Zustand**
- **Testing:** **Vitest** for unit and integration testing.
- **Build Tool:** **Vite**

## 3. Architecture

### 3.1. Clean Architecture

We will follow principles of clean architecture, separating concerns into distinct layers:

- **Domain/State:** Contains the core application logic and state, managed by Zustand. This layer is independent of any UI framework.
- **Application:** Contains component-specific logic and hooks that connect the UI to the state.
- **Presentation (UI):** Contains the React components responsible for rendering the UI. These components should be as "dumb" as possible, receiving data and callbacks as props.

### 3.2. State Management

- **Global State:** **Zustand** will be used for managing global application state.
  - State should be modeled in a clear, normalized fashion.
  - Actions that modify the state should be co-located with the relevant store.
- **Local State:** **React Hooks** (`useState`, `useReducer`) should be used for state that is local to a single component (e.g., form inputs, UI toggles).

## 4. Component Development

- **Functional Components:** All new components must be functional components using React Hooks. Class components are disallowed.
- **TypeScript:** All components and logic must be strongly typed. Use interfaces and types to define props, state, and data structures.
- **Props:** Components should receive data and callbacks via props. Avoid components reaching into global state directly when they can receive the necessary data from a parent container component.

## 5. Styling

- **Tailwind CSS:** All styling will be done using Tailwind CSS utility classes.
  - Avoid writing custom CSS files or using CSS-in-JS libraries.
  - Use `@apply` in a global CSS file for rare cases of complex, reusable component styles that cannot be easily achieved with standard utilities.
  - Theme customizations (colors, spacing, fonts) should be defined in `tailwind.config.js`.

## 6. UI/UX Principles

- **Responsive Design:** The application must be fully responsive and usable across a range of screen sizes, from mobile to desktop.
- **Accessibility (a11y):** Adhere to WCAG 2.1 guidelines. Use semantic HTML, provide ARIA attributes where necessary, and ensure keyboard navigability.
- **Performance:** The application should be fast and responsive. Optimize component rendering, use memoization (`React.memo`) where appropriate, and be mindful of bundle size.

## 7. Testing

- **Unit Testing:** **Vitest** will be used for unit tests.
  - All core logic (Zustand stores, utility functions) must have comprehensive unit test coverage.
  - UI components should be tested to verify rendering and interaction logic.
- **Testing Library:** Use `@testing-library/react` for interacting with components in tests to ensure they are tested from a user's perspective.

## 8. Code Quality & Conventions

- **Linting & Formatting:** ESLint and Prettier will be used to enforce a consistent code style. These checks will be run automatically on pre-commit hooks.
- **File Structure:** Organize files by feature or domain. A typical feature folder might contain components, hooks, and state definitions related to that feature.
- **Naming Conventions:**
  - Components: `PascalCase` (e.g., `MessageList.tsx`)
  - Hooks: `useCamelCase` (e.g., `useMessageStore.ts`)
  - Files: `kebab-case` or `PascalCase` for components.
- **Imports:** Use absolute imports configured via `tsconfig.json` for cleaner import paths.

This constitution is a living document. Changes and amendments can be proposed via pull requests and must be agreed upon by the team.
