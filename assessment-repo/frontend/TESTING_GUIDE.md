# Testing Guide

## How to Run Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode (Recommended for Development)
```bash
npm run test:watch
```
This will automatically re-run tests when you make changes to your code.

### Run Tests with Coverage
```bash
npm test -- --coverage
```

### Run Specific Test File
```bash
npm test DataGrid.test.tsx
```

### Run Tests Matching a Pattern
```bash
npm test -- --testNamePattern="pagination"
```

## Test Structure

All tests are located in the `tests/` directory, mirroring the source structure:

```
tests/
├── components/          # Component tests
│   ├── DataGrid.test.tsx
│   ├── StatusCards.test.tsx
│   ├── MetricsChart.test.tsx
│   ├── Tabs.test.tsx
│   ├── Pagination.test.tsx
│   ├── ThemeToggle.test.tsx
│   ├── Loading.test.tsx
│   └── ErrorDisplay.test.tsx
└── lib/                # Utility tests
    ├── api-client.test.ts
    └── utils.test.ts
```

## What's Being Tested

### Component Tests

#### DataGrid Component
- ✅ Renders table with data
- ✅ Filters by status (healthy/warning/error)
- ✅ Searches by message content
- ✅ Displays empty state when no results
- ✅ Pagination (shows 10 items per page)
- ✅ Page navigation (next/previous)
- ✅ Resets to page 1 when filters change

#### StatusCards Component
- ✅ Displays status counts correctly
- ✅ Shows all status labels (Healthy, Warnings, Errors)
- ✅ StatusList renders all items
- ✅ Pagination for large datasets

#### MetricsChart Component
- ✅ Renders chart with title
- ✅ Displays custom title
- ✅ Calculates and shows average value
- ✅ Displays max and min values
- ✅ Handles empty data gracefully

#### Tabs Component
- ✅ Renders all tab labels
- ✅ Shows default tab content
- ✅ Switches tab content on click
- ✅ Highlights active tab

#### Pagination Component
- ✅ Doesn't render when only one page
- ✅ Shows pagination controls for multiple pages
- ✅ Displays correct item range
- ✅ Navigates to next/previous page
- ✅ Disables buttons at boundaries
- ✅ Page number clicking

#### ThemeToggle Component
- ✅ Renders toggle button
- ✅ Toggles theme on click
- ✅ Persists theme in localStorage

#### Loading & ErrorDisplay Components
- ✅ Renders loading spinner
- ✅ Displays error messages
- ✅ Retry button functionality

### Utility Tests

#### API Client (`lib/api-client.test.ts`)
- ✅ Fetches and caches metrics
- ✅ Fetches and caches status
- ✅ Retry logic on failure
- ✅ Cache clearing functionality

#### Utils (`lib/utils.test.ts`)
- ✅ Date formatting
- ✅ Relative time formatting
- ✅ Percentage change calculation
- ✅ Status color mapping

## Writing New Tests

### Example Test Structure

```typescript
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import YourComponent from "@/components/YourComponent";

describe("YourComponent", () => {
  it("renders correctly", () => {
    render(<YourComponent />);
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });

  it("handles user interaction", async () => {
    render(<YourComponent />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    
    await waitFor(() => {
      expect(screen.getByText("Result")).toBeInTheDocument();
    });
  });
});
```

## Common Testing Patterns

### Testing User Interactions
```typescript
// Click events
fireEvent.click(screen.getByRole("button"));

// Input changes
fireEvent.change(screen.getByPlaceholderText("Search..."), {
  target: { value: "test" },
});

// Select dropdown
fireEvent.change(screen.getByRole("combobox"), {
  target: { value: "option" },
});
```

### Testing Async Operations
```typescript
await waitFor(() => {
  expect(screen.getByText("Loaded content")).toBeInTheDocument();
});
```

### Testing Component State
```typescript
// Check if element exists
expect(screen.getByText("Text")).toBeInTheDocument();

// Check if element doesn't exist
expect(screen.queryByText("Text")).not.toBeInTheDocument();

// Check for multiple instances
expect(screen.getAllByText("Text")).toHaveLength(3);
```

### Testing Props and Callbacks
```typescript
const mockCallback = jest.fn();
render(<Component onAction={mockCallback} />);

fireEvent.click(screen.getByRole("button"));
expect(mockCallback).toHaveBeenCalledTimes(1);
expect(mockCallback).toHaveBeenCalledWith(expectedValue);
```

## Test Coverage Goals

- **Component Tests**: Test rendering, user interactions, and state changes
- **Utility Tests**: Test all functions with various inputs and edge cases
- **Integration Tests**: Test component interactions and data flow
- **Edge Cases**: Test empty states, error states, and boundary conditions

## Troubleshooting

### Tests Failing After Code Changes
1. Run tests in watch mode to see what broke
2. Update test expectations to match new component behavior
3. Check if new props or behavior need testing

### Module Not Found Errors
- Ensure paths in `jest.config.js` match your project structure
- Check `tsconfig.json` paths configuration
- Verify imports use `@/` prefix correctly

### Async Test Issues
- Use `waitFor` for async updates
- Ensure `await` is used for async operations
- Mock async functions if needed

## Continuous Testing

For best development experience:
1. Keep `npm run test:watch` running while developing
2. Write tests before or alongside new features
3. Update tests when refactoring code
4. Aim for high test coverage on critical components


