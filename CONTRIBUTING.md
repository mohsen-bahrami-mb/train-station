# Contributing to German Train Stations App

Thank you for your interest in contributing! This guide explains how to contribute code, fix bugs, and suggest improvements.

## Getting Started

### 1. Set Up Development Environment

```bash
# Clone the repository
git clone <repository-url>
cd train-station

# Install dependencies
pnpm install

# Start development server
pnpm run dev
```

### 2. Create a Feature Branch

```bash
git checkout -b feature/your-feature-name
# or for bugfixes
git checkout -b fix/issue-description
```

## Development Guidelines

### Code Style

We follow these conventions:

1. **File Organization**
   - Variables and properties first
   - Functions and methods after
   - Imports at top
   - Types and interfaces in separate files

2. **Naming Conventions**
   - Components: PascalCase (`MapComponent.tsx`)
   - Functions/variables: camelCase (`fetchStations`)
   - Constants: UPPER_SNAKE_CASE (`DEFAULT_ZOOM_LEVEL`)
   - CSS classes: kebab-case (`.station-item`)

3. **Comments**
   - Explain WHY, not WHAT
   - Only for complex business logic
   - Use JSDoc for public functions

### TypeScript Best Practices

- Always use type annotations for function parameters and returns
- Create interfaces for complex objects in `types/` directory
- Use `type` for unions and `interface` for object shapes
- Avoid `any` type

```typescript
// Good
interface Station {
  id: string;
  name: string;
  city: string;
  latitude: number;
  longitude: number;
}

function filterStations(stations: Station[], city: string): Station[] {
  // Implementation
}

// Avoid
function filterStations(stations: any, city: any): any {
  // Implementation
}
```

### Component Structure

```typescript
// 1. Imports
import { useState } from "react";
import "./MyComponent.css";

// 2. Types/Interfaces
interface MyComponentProps {
  data: string;
  onAction: () => void;
}

// 3. Component
export function MyComponent({ data, onAction }: MyComponentProps) {
  // 4. State
  const [value, setValue] = useState("");

  // 5. Effects
  useEffect(() => {
    // Side effects
  }, []);

  // 6. Handlers
  const handleClick = () => {
    // Logic
  };

  // 7. Render
  return <div onClick={handleClick}>{data}</div>;
}
```

## Testing

### Writing Tests

All significant code should have tests. Create `.test.ts` or `.test.tsx` files:

```typescript
import { describe, it, expect, vi } from "vitest";
import { MyComponent } from "./MyComponent";

describe("MyComponent", () => {
  it("should render correctly", () => {
    const { container } = render(<MyComponent data="test" onAction={() => {}} />);
    expect(container.querySelector("div")).toBeInTheDocument();
  });

  it("should call onAction when clicked", () => {
    const mockAction = vi.fn();
    const { container } = render(
      <MyComponent data="test" onAction={mockAction} />
    );
    
    container.querySelector("div")?.click();
    expect(mockAction).toHaveBeenCalled();
  });
});
```

### Running Tests

```bash
# Run all tests
pnpm run test --run

# Watch mode (for development)
pnpm run test

# With UI
pnpm run test:ui

# Coverage (if configured)
pnpm run test -- --coverage
```

### Test Coverage Goals

- Service functions: 100%
- Components: Core interactions documented
- Utilities: High coverage for pure functions
- Pages: Happy path and error handling

## Git Workflow

### Commit Messages

Use clear, descriptive commit messages:

```
# Good
feat(map): add zoom to selected station feature
fix(filter): handle cities with special characters
docs: update deployment instructions

# Avoid
fixed stuff
updated code
changes
```

### Commit Checklist

Before committing:

- [ ] Code follows style guidelines
- [ ] Tests pass: `pnpm run test --run`
- [ ] No console errors: Check browser DevTools
- [ ] Build succeeds: `pnpm run build`
- [ ] No unused imports: Run `pnpm run typecheck`

```bash
# Run all checks before commit
pnpm run test --run && pnpm run build && pnpm run typecheck
```

### Pull Request Process

1. **Update Documentation**
   - Update README.md if adding features
   - Add comments for complex logic
   - Update DEPLOYMENT.md if changing deployment process

2. **Keep PR Focused**
   - One feature or fix per PR
   - Link related issues
   - Provide clear description

3. **PR Description Template**

   ```markdown
   ## Description
   Brief description of changes.

   ## Motivation
   Why these changes?

   ## Testing
   How to test these changes?

   ## Screenshots (if applicable)
   Add before/after screenshots.

   Fixes #123
   ```

## Adding Features

### Adding a New Component

1. Create component file: `app/components/MyComponent.tsx`
2. Create styles: `app/components/MyComponent.css`
3. Create tests: `app/components/MyComponent.test.tsx`
4. Export from parent: Update imports
5. Add to stories (if using Storybook)

### Adding a New Service

1. Create service: `app/services/myService.ts`
2. Create types: Add to `app/types/`
3. Create tests: `app/services/myService.test.ts`
4. Document API in comments

### Adding Dependencies

```bash
# Production dependency
pnpm add some-package

# Development dependency
pnpm add -D some-package

# Always commit pnpm-lock.yaml
git add pnpm-lock.yaml
```

## Styling Guidelines

### CSS Organization

- Use component-scoped CSS files
- Follow BEM naming convention
- Use modern CSS (Grid, Flexbox, CSS Variables)

```css
/* Block */
.station-item {
  /* Base styles */
}

/* Element */
.station-item__name {
  /* Element styles */
}

/* Modifier */
.station-item--selected {
  /* Modification styles */
}

/* State */
.station-item:hover {
  /* State styles */
}
```

### Responsive Design

```css
/* Mobile first approach */
.container {
  padding: 1rem;
}

@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
  }
}
```

## Performance Tips

1. **Avoid Unnecessary Re-renders**
   - Use `React.memo` for pure components
   - Memoize expensive calculations
   - Use `useCallback` for event handlers

2. **Bundle Size**
   - Use tree-shaking compatible imports
   - Lazy load heavy components
   - Monitor bundle size with analysis tools

3. **Map Performance**
   - Cluster markers for large datasets
   - Lazy load tile layers
   - Debounce filter operations

## Accessibility

- Use semantic HTML (`<button>` not `<div>`)
- Add ARIA labels: `aria-label="Close"`
- Test with keyboard navigation
- Ensure color contrast meets WCAG AA standards

## Security Considerations

- Never commit `.env` files with secrets
- Validate user input
- Use HTTPS in production
- Keep dependencies updated: `pnpm update`
- Check for vulnerabilities: `pnpm audit`

## Common Tasks

### Adding a New Route

```typescript
// In routes.ts
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/train-stations.tsx"),
  route("about", "routes/about.tsx"),
] satisfies RouteConfig;
```

### Updating Types

```typescript
// In app/types/station.ts
export interface Station {
  // Add new fields here
  newField?: string;
}
```

### Adding Environment Variables

```bash
# In .env.local
VITE_API_BASE_URL=http://localhost:3000

# In code
const apiUrl = import.meta.env.VITE_API_BASE_URL;
```

## Debugging

### Browser DevTools

- React Developer Tools extension
- Redux DevTools (if using Redux)
- Network tab for API calls
- Console for errors

### VS Code Debugging

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Chrome",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}"
    }
  ]
}
```

## Helpful Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [Leaflet Documentation](https://leafletjs.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## Questions?

- Check existing issues and discussions
- Ask in pull request comments
- Create a new discussion for questions

## License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Happy coding! 🚀
