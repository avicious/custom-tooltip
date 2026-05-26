# Custom Tooltip

A lightweight, accessible, and highly customizable React Tooltip component. It provides contextual information when a user hovers over or focuses on an element.

## Live Demo

**Check out the live version of this project here:** [avicious.github.io/custom-tooltip/](https://avicious.github.io/custom-tooltip/)

## Features

- **Fully Accessible:** Includes keyboard support (`onFocus` / `onBlur`) and proper ARIA attributes (`role="tooltip"`, `aria-describedby`, `aria-hidden`) for screen readers.
- **Lightweight:** Minimal footprint using standard React hooks (`useState`, `useId`).
- **CSS Modules:** Encapsulated styling to prevent class name collisions.

## Usage

Wrap any React node (like a button, icon, or text) inside the `<Tooltip>` component and pass the desired text to the `infoText` prop.

```javascript
import Tooltip from "./Tooltip";

export default function App() {
  return (
    <main>
      <Tooltip infoText="Click here to submit your form!">
        <button type="button">Submit</button>
      </Tooltip>
    </main>
  );
}
```
