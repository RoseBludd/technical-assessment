# Frontend Specialist Assessment

## Objective

Create a modern, responsive dashboard using Next.js 14 that demonstrates your frontend expertise.

## Project Overview

You'll be building a metrics dashboard that:

- Displays real-time and historical data
- Implements responsive layouts
- Handles loading and error states
- Uses modern React patterns

## Tasks

### 1. Dashboard Implementation (40 points)

```tsx
// Example component structure provided
import { Suspense } from "react";
import { MetricsChart, DataGrid, StatusCards } from "./components";

export default function Dashboard() {
  return (
    <div className="dashboard-layout">
      <Suspense fallback={<Loading />}>{/* Implement your dashboard here */}</Suspense>
    </div>
  );
}
```

Requirements:

- Use Next.js 14 App Router
- Implement Server and Client Components appropriately
- Create reusable components
- Add proper loading states
- Handle errors gracefully
- Make it responsive (mobile-first)

### 2. Data Integration (30 points)

We provide a mock API in `api/mock-data.ts`:

```typescript
// Example usage
const data = await fetchMetrics(); // Returns mock time-series data
const status = await fetchStatus(); // Returns mock status updates
```

Requirements:

- Implement data fetching using provided mock API
- Add proper TypeScript types
- Handle loading states
- Implement error boundaries
- Add retry logic
- Cache responses appropriately

### 3. Performance & Testing (30 points)

Requirements:

- Add component tests using React Testing Library
- Implement performance monitoring
- Optimize bundle size
- Add error tracking
- Document performance decisions

## Getting Started

1. Setup project:

```bash
# Everything is local - no external services needed
npm install
npm run dev
```

2. Available Scripts:

```bash
npm run dev        # Start development server
npm run test      # Run tests
npm run lint      # Check code quality
npm run build     # Production build
```

3. Project Structure:

```
frontend/
├── app/                # Next.js 14 app directory
├── components/         # Reusable components
├── lib/               # Utilities and helpers
├── api/               # Mock API endpoints
└── tests/             # Test files
```

## Provided Resources

- Mock API with TypeScript types
- Basic component templates
- Test setup and examples
- ESLint configuration
- Example data structures

## Requirements

### Technical

- Next.js 14
- TypeScript
- Tailwind CSS
- React Testing Library
- ESLint + Prettier

### Features

- Metrics visualization
- Data tables
- Status indicators
- Search/filter functionality
- Responsive design
- Dark/light mode

### Testing

- Component tests
- Integration tests
- Performance tests
- Accessibility tests

## Evaluation Criteria

### Code Quality (30%)

- Clean, maintainable code
- TypeScript usage
- Error handling
- Code organization

### UI/UX (30%)

- Responsive design
- Loading states
- Error states
- Visual consistency

### Performance (20%)

- Load time optimization
- Bundle size
- Render optimization
- Caching strategy

### Testing (20%)

- Test coverage
- Test quality
- Edge cases
- Accessibility testing

## Tips

- Start with component structure
- Use provided mock data
- Focus on core functionality first
- Document key decisions
- Consider edge cases
- Test thoroughly

## Submission Checklist

- [ ] All features implemented
- [ ] Tests passing
- [ ] Performance optimized
- [ ] Documentation complete
- [ ] Code linting clean
- [ ] Responsive design working
- [ ] Dark/light mode working

## Notes

- All data is mocked locally - no external services needed
- No authentication required
- No backend integration needed
- Focus on frontend implementation
- Document any assumptions made

### Project Documentation

- **Key Design Decisions**:
  - **Next.js 14 App Router**: Leveraged for its server-centric routing, React Server Components (RSC) for improved performance, and simplified data fetching patterns. The main dashboard page (`app/dashboard/page.tsx`) is an RSC.
  - **Component-Based Architecture**:
    - **Async Data-Fetching Components (Server Components)**: `AsyncMetricsChart`, `AsyncDataGrid`, and `StatusCards` are implemented as Server Components. Each is responsible for fetching its own data using the `fetchWithRetry` utility. This encapsulates data fetching logic close to where it's used.
    - **Display Components (Client Components)**: `MetricsChart` and `DataGrid` are Client Components that receive data as props from their respective async parent components. They handle the presentation and any client-side interactions or effects (like performance monitoring hooks).
    - **Utility Components**: `Loading` (used as a Suspense fallback), `ErrorBoundary` (Client Component for error handling), and `ThemeToggle` (Client Component for interactivity).
    - All components are organized in the `components/` directory for modularity.
  - **Client Components for Interactivity and Effects**: Components requiring user interaction, browser-specific APIs, or React hooks like `useEffect` and `useState` (e.g., `ThemeToggle`, `ErrorBoundary`, `MetricsChart`, `DataGrid`) are Client Components ("use client").
  - **Suspense for Loading States**: `DashboardPage` uses `React.Suspense` to wrap each async data-fetching component (`AsyncMetricsChart`, `AsyncDataGrid`, `StatusCards`), providing a `Loading` component as a fallback. This allows parts of the page to render and display data independently as it becomes available.
  - **Error Handling**:
    - `ErrorBoundary` component (Client Component) wraps sections of the `DashboardPage` to catch and handle client-side rendering errors gracefully.
    - `fetchWithRetry` utility is implemented in `lib/data-fetch.ts` for resilient data fetching from the mock API, handling transient network errors by retrying requests.
  - **Styling**: Tailwind CSS is used for utility-first styling, enabling rapid UI development and consistency.
  - **TypeScript**: Strict TypeScript is enforced throughout the project for type safety, improved code quality, and better developer experience.
- **Performance Decisions & Optimizations**:
  - **Parallel Data Fetching with Suspense**: The `DashboardPage` renders multiple Server Components (`AsyncMetricsChart`, `AsyncDataGrid`, `StatusCards`), each wrapped in its own `Suspense` boundary. This allows these components to fetch their data and render in parallel, improving the perceived load time of the dashboard as different sections can appear as soon as their data is ready.
  - **Custom Performance Monitoring**:
    - Client-side rendering performance for `MetricsChart` and `DataGrid` is monitored using `markPerformance` and `measurePerformance` within their `useEffect` hooks. This helps in understanding the time taken for these components to render in the browser.
  - **Next.js Built-in Optimizations**: Relies on Next.js features like automatic code splitting per page/component and server-side rendering capabilities of RSCs to improve bundle size and load times.
  - **Retry Logic for API Calls**: The `fetchWithRetry` function enhances resilience by automatically retrying failed API requests, which can improve user experience under unstable network conditions.
  - **Caching Strategy**: Next.js App Router provides aggressive caching for fetched data in Server Components by default. This reduces redundant API calls on navigation or during re-renders where the underlying data hasn't changed, leading to faster page loads and reduced server load.
  - **Minimal Client-Side JavaScript**: By leveraging Server Components for data fetching and initial rendering (e.g., `AsyncMetricsChart`, `AsyncDataGrid`, `StatusCards`), the amount of JavaScript shipped to and executed by the client is minimized. Client Components (`MetricsChart`, `DataGrid`) are used
