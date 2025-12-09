# Testing Documentation

## Quick Start

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode (Auto-reload on changes)
```bash
npm run test:watch
```

### Run Tests with Coverage Report
```bash
npm run test:coverage
```

## Test Structure

```
tests/
├── components/              # React component tests
│   ├── DataGrid.test.tsx   # Table component with search/filter/pagination
│   ├── StatusCards.test.tsx # Status cards and list components
│   ├── MetricsChart.test.tsx # Chart component tests
│   ├── Tabs.test.tsx       # Tab navigation component
│   ├── Pagination.test.tsx # Pagination controls
│   ├── ThemeToggle.test.tsx # Dark/light mode toggle
│   ├── Loading.test.tsx    # Loading states
│   └── ErrorDisplay.test.tsx # Error handling
└── lib/                    # Utility function tests
    ├── api-client.test.ts  # API client with caching/retry
    └── utils.test.ts       # Helper functions
```

## Test Coverage

### Components Tested ✅

1. **DataGrid**
   - Renders table with data
   - Filters by status
   - Search functionality
   - Pagination (10 items per page)
   - Empty states

2. **StatusCards**
   - Displays status counts
   - Renders status labels
   - Pagination support

3. **MetricsChart**
   - Chart rendering
   - Average/Max/Min calculations
   - Empty data handling

4. **Tabs**
   - Tab switching
   - Active state highlighting
   - Content rendering

5. **Pagination**
   - Page navigation
   - Item range display
   - Button states (disabled/enabled)

6. **ThemeToggle**
   - Theme switching
   - LocalStorage persistence
   - Icon display

### Utilities Tested ✅

1. **API Client**
   - Data fetching
   - Caching (30s duration)
   - Retry logic (3 attempts)
   - Cache clearing

2. **Utils**
   - Date formatting
   - Relative time formatting
   - Percentage calculations
   - Status color mapping

## Running Specific Tests

```bash
# Run single test file
npm test DataGrid.test.tsx

# Run tests matching pattern
npm test -- --testNamePattern="pagination"

# Run tests in specific directory
npm test tests/components/

# Run with verbose output
npm test -- --verbose
```

## Test Commands Reference

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate coverage report |
| `npm run test:ci` | CI mode (single run with coverage) |

## Writing Tests

### Example: Testing a Component

```typescript
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import MyComponent from "@/components/MyComponent";

describe("MyComponent", () => {
  it("renders correctly", () => {
    render(<MyComponent />);
    expect(screen.getByText("Expected Text")).toBeInTheDocument();
  });

  it("handles user interactions", async () => {
    render(<MyComponent />);
    const button = screen.getByRole("button");
    fireEvent.click(button);
    expect(screen.getByText("Result")).toBeInTheDocument();
  });
});
```

### Example: Testing Async Operations

```typescript
import { waitFor } from "@testing-library/react";

it("loads data asynchronously", async () => {
  render(<DataComponent />);
  
  await waitFor(() => {
    expect(screen.getByText("Loaded data")).toBeInTheDocument();
  });
});
```

## Test Best Practices

1. **Test Behavior, Not Implementation**
   - Test what the user sees and can do
   - Don't test internal state details

2. **Keep Tests Simple**
   - One assertion per test when possible
   - Use descriptive test names

3. **Test Edge Cases**
   - Empty data
   - Error states
   - Boundary conditions (first/last page, etc.)

4. **Mock External Dependencies**
   - Mock API calls
   - Mock browser APIs (localStorage, etc.)

5. **Use Accessibility Queries**
   - Prefer `getByRole`, `getByLabelText`
   - Better for accessibility and user-centric testing

## Current Test Status

✅ All core components have tests  
✅ Pagination functionality tested  
✅ Search and filter tested  
✅ Error handling tested  
✅ Utility functions tested  

## Notes

- Tests use React Testing Library for component testing
- Jest is the test runner
- Tests run in jsdom environment (browser simulation)
- Coverage reports show which code is tested


