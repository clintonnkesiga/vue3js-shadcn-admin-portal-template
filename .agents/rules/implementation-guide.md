---
trigger: always_on
---

# Smart Float — Antigravity Editor Rules

> Vue 3 · TypeScript · Tailwind CSS · shadcn/vue · Spring Boot APIs · TDD

---

## 1. Project Identity

- **Repo name:** `smart-float-frontend`
- **Frontend stack:** Vue 3 (Composition API) · TypeScript · Tailwind CSS · shadcn/vue
- **Backend:** Spring Boot REST APIs (consumed, not authored here)
- **Paradigm:** Test-Driven Development (frontend-first)
- **Language:** TypeScript strict mode — no `any`, no implicit types
- **State management:** Pinia

---

## 2. Folder Structure

```
src/
├── assets/
├── components/
│   ├── ui/              # shadcn/vue primitives (do not edit directly)
│   └── app/             # project-specific composed components
├── composables/         # reusable Vue composables (use*)
├── features/            # feature-sliced modules
│   └── [feature]/
│       ├── components/
│       ├── composables/
│       ├── services/
│       ├── types/
│       └── __tests__/
├── layouts/
├── pages/ (or views/)
├── router/
├── services/            # global API clients & interceptors
├── stores/              # Pinia stores
├── types/               # global TypeScript interfaces & enums
└── utils/               # pure helper functions
```

- Co-locate tests with the code they test inside `__tests__/` at the feature level.
- Never place business logic directly in `.vue` files — extract to composables or services.

---

## 3. Test-Driven Development (TDD)

### 3.1 The Red-Green-Refactor Loop

1. **Red** — Write a failing test that describes the desired behaviour.
2. **Green** — Write the minimum code to make it pass.
3. **Refactor** — Clean up without breaking tests.

Never write implementation code without a corresponding failing test first.

### 3.2 Testing Stack

- **Unit & Integration:** Vitest + Vue Test Utils
- **Component:** Vitest + Testing Library (`@testing-library/vue`)
- **E2E (optional):** Playwright
- **API mocking:** MSW (Mock Service Worker) for HTTP, `vi.fn()` for modules

### 3.3 Test File Conventions

```
ComponentName.spec.ts      # component tests
useComposable.spec.ts      # composable tests
featureService.spec.ts     # service/API layer tests
```

### 3.4 Test Structure (AAA)

```ts
describe("ComponentName", () => {
  it("should [observable behaviour] when [condition]", () => {
    // Arrange
    // Act
    // Assert
  });
});
```

### 3.5 What to Test

| Layer       | Focus                                                      |
| ----------- | ---------------------------------------------------------- |
| Components  | rendering, user interactions, emitted events, slot content |
| Composables | state transitions, return values, side-effect isolation    |
| Services    | correct HTTP calls, error handling, response mapping       |
| Stores      | actions, getters, state mutations                          |
| Utils       | pure function input/output                                 |

### 3.6 Testing Rules

- Query DOM by role/label/text, never by CSS class or implementation detail.
- Mock Spring Boot API calls with MSW handlers — never hit real endpoints in tests.
- Each test must be independent; no shared mutable state between tests.
- Aim for ≥ 80 % coverage on business logic; 100 % on pure utils.
- Prefer integration tests over unit tests for components with children.

---

## 4. TypeScript

- `strict: true` in `tsconfig.json` — always.
- Define explicit return types on all functions and composables.
- Use `interface` for object shapes, `type` for unions/aliases.
- Use `enum` only when values need to be iterable; prefer `const` objects with `as const` otherwise.
- No `as` type assertions except at API response boundaries; validate with a schema (e.g. Zod).
- Export types from a barrel `index.ts` per feature.

```ts
// Good
interface FloatItem {
  id: string;
  label: string;
  value: number;
}

// Bad
const item: any = getItem();
```

---

## 5. Vue 3 Component Rules

### 5.1 Composition API Only

- Always use `<script setup lang="ts">`.
- No Options API. No class components.

### 5.2 Component Design

- One component per file.
- Components are **dumb by default** — receive props, emit events, no direct API calls.
- Smart/container components live in `features/[feature]/components/` and orchestrate composables.
- Max ~200 lines per `.vue` file; extract logic into composables if longer.

### 5.3 Props & Emits

```ts
// Always define with TypeScript generics
const props = defineProps<{
  label: string;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  change: [value: string];
  submit: [];
}>();
```

- Provide defaults with `withDefaults`.
- Validate complex props with runtime checks in dev mode.

### 5.4 Naming

| Item            | Convention            | Example               |
| --------------- | --------------------- | --------------------- |
| Component file  | PascalCase            | `FloatCard.vue`       |
| Composable file | camelCase             | `useFloatData.ts`     |
| Store file      | camelCase             | `floatStore.ts`       |
| CSS class       | kebab-case (Tailwind) | `text-sm font-medium` |
| Event name      | camelCase             | `emit('valueChange')` |
| Prop            | camelCase             | `isLoading`           |

---

## 6. Composables

- Prefix with `use`: `useFloatItems`, `useApiRequest`.
- Return a plain object — never a reactive wrapper of the whole composable.
- Keep composables pure and side-effect-free where possible; isolate side effects clearly.
- Accept optional configuration objects, not positional arguments beyond the first.

```ts
// Good
export function useFloatItems(options?: { pageSize?: number }) { ... }

// Bad
export function useFloatItems(pageSize: number, sortBy: string, ...) { ... }
```

---

## 7. API Service Layer (Spring Boot Integration)

### 7.1 HTTP Client Setup

- Use `axios` with a configured instance in `src/services/httpClient.ts`.
- Centralise base URL, timeout, auth headers, and interceptors there.
- Never call `axios` directly from components or stores.

### 7.2 Service Structure

```ts
// src/features/float/services/floatService.ts
export async function fetchFloatItems(): Promise<FloatItem[]> {
  const { data } = await http.get<FloatItem[]>("/api/float/items");
  return data;
}
```

### 7.3 Error Handling

- Map Spring Boot error responses to typed `AppError` objects in the interceptor.
- Never swallow errors silently — always log or re-throw.
- Surface user-facing errors through a global notification composable.
- Alawys run npm build to ensure there are no errors at run time

### 7.4 API Contracts

- Define request/response types in `src/features/[feature]/types/`.
- Validate responses with Zod schemas at the service boundary.
- Use MSW to mock all API endpoints during development and tests.

---

## 8. State Management (Pinia)

- One store per feature domain.
- Store only **global or cross-component** state; local UI state stays in composables.
- Actions are the only place that mutate state; no direct state mutation outside actions.
- Use `storeToRefs` when consuming store refs in components.

```ts
// Good
const { items, isLoading } = storeToRefs(useFloatStore());

// Bad
const store = useFloatStore();
store.items; // loses reactivity tracking
```

---

## 9. Tailwind CSS & shadcn/vue

- Use Tailwind utility classes directly in templates — no custom CSS unless unavoidable.
- Never use inline `style` attributes for values that have a Tailwind equivalent.
- Extract repeated class strings into a `const` or component variant using `cva` (class-variance-authority).
- shadcn/vue components live in `src/components/ui/` — treat them as read-only primitives; wrap in `src/components/app/` to customise.
- Use CSS variables defined in `tailwind.config.ts` for brand colours.

---

## 10. JavaScript / General Programming Principles

### 10.1 Immutability

- Treat all data as immutable by default; use spread/`Object.assign` for updates.
- Never mutate function arguments.

### 10.2 Pure Functions

- Prefer pure functions (no side effects, deterministic output) for all utilities.
- Side effects belong in composables or services, clearly labelled.

### 10.3 Single Responsibility

- Every function, composable, component, and store does exactly one thing.
- If naming requires "and", split it.

### 10.4 DRY (Don't Repeat Yourself)

- Extract duplicated logic to shared composables or utils after the second occurrence.
- Avoid premature abstraction — duplicate once, abstract the second time.

### 10.5 KISS & YAGNI

- Write the simplest code that satisfies the current requirement.
- Do not add features or abstractions until they are concretely needed.

### 10.6 Meaningful Naming

- Variables and functions are verbs (`fetchItems`, `isLoading`) or nouns (`floatItem`).
- Boolean variables start with `is`, `has`, `can`, or `should`.
- Avoid abbreviations except universally understood ones (`id`, `url`, `api`).

### 10.7 Error Boundaries

- Handle every `Promise` — no unhandled rejections.
- Use `try/catch` in async functions; propagate meaningful errors.
- Define a typed `AppError` union for expected error categories.

### 10.8 Async/Await

- Always use `async/await` over raw `.then()` chains.
- Destructure `{ data, error }` patterns for readability.

---

## 11. Git & Code Quality

- **Commits:** follow Conventional Commits (`feat:`, `fix:`, `test:`, `refactor:`, `chore:`).
- **Branching:** `feature/`, `fix/`, `test/` prefixes from `main`.
- **Linting:** ESLint with `@typescript-eslint` + `eslint-plugin-vue` — zero warnings in CI.
- **Formatting:** Prettier — enforced on commit via `lint-staged` + `husky`.
- **Pre-commit hook:** runs `eslint`, `prettier --check`, and `vitest --run`.
- Do not commit commented-out code; use `TODO:` comments with a ticket reference if needed.

---

## 12. Accessibility (a11y)

- All interactive elements must be keyboard navigable.
- Use semantic HTML elements (`<button>`, `<nav>`, `<main>`, etc.).
- Every image has descriptive `alt` text.
- Colour contrast ratio ≥ 4.5:1 for normal text (WCAG AA).
- Use `aria-*` attributes only when semantic HTML is insufficient.

---

## 13. Performance

- Lazy-load routes with `defineAsyncComponent` / dynamic `import()`.
- Use `v-memo` for expensive list renders; `shallowRef` for large non-reactive trees.
- Paginate or virtualise lists longer than 100 items.
- Avoid watchers on deeply nested objects; prefer computed properties.

---

## 14. Security

- Never embed secrets or API keys in frontend code; use environment variables (`.env`).
- Sanitise all user-generated content before rendering (use `v-html` only with sanitised strings).
- Validate and strip unexpected fields from API responses at the service layer.
- Use HTTPS for all API calls; never disable SSL verification.

---

## 15. Definition of Done

A feature is complete only when:

- [ ] Failing tests were written first (TDD red step documented in commit history).
- [ ] All tests pass (`vitest --run`).
- [ ] Coverage thresholds are met.
- [ ] ESLint and Prettier report zero errors.
- [ ] Component is accessible (keyboard + screen reader spot-check).
- [ ] PR description references the test cases added.
