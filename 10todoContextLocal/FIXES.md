# Todo app fixes

## Errors found and fixed

- **App disappeared after adding a todo:** `TodoItem` used `useState` without importing it. Rendering the first new item caused a `ReferenceError`, which crashed the app. Imported `useState` from React.
- **Form/component lint errors:** Removed unused default `React` imports from `TodoForm` and `TodoItem`.
- **Context API mismatch:** The context's fallback value exposed `updatedTodo`, while the app and components use `updateTodo`. Renamed the fallback property and removed unused placeholder callback arguments.
- **Todos could be lost on refresh in Strict Mode:** The initial effect loaded saved todos while another initial effect wrote the empty state to local storage. Load saved todos in the `useState` initializer instead, before persistence runs.
- **Lint rejected state loading in an effect:** Removing the state-setting hydration effect also fixes the `react-hooks/set-state-in-effect` error.

## Validation

- `npm run lint`
- `npm run build`
