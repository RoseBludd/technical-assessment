# Next.js 14 Metrics Dashboard

A modern, responsive dashboard built with Next.js 14, TypeScript, and Tailwind CSS for visualizing real-time and historical metrics data.

![Dashboard Preview](https://via.placeholder.com/1200x600?text=Metrics+Dashboard)

## Features

- **Real-time Data Visualization**: Interactive charts for time-series data
- **Status Monitoring**: Real-time system status updates with visual indicators
- **Data Grid**: Searchable and sortable tabular data display
- **Responsive Design**: Mobile-first approach that works on all devices
- **Dark/Light Mode**: Theme support with system preference detection
- **Performance Monitoring**: Built-in performance tracking
- **Accessibility**: WCAG compliant with full keyboard navigation
- **Error Handling**: Comprehensive error boundaries and fallbacks

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Testing**: Jest, React Testing Library, Jest-Axe
- **Performance**: Custom performance monitoring utilities

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd assessment-full-stack-developer-joshua/frontend
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Start the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
frontend/
├── src/
│   ├── app/                 # Next.js 14 app directory
│   │   ├── dashboard/       # Dashboard page
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Home page
│   ├── components/          # Reusable components
│   │   ├── charts/          # Chart components
│   │   ├── dashboard/       # Dashboard-specific components
│   │   ├── layout/          # Layout components
│   │   └── ui/              # UI components
│   ├── lib/                 # Utilities and helpers
│   │   ├── api.ts           # API utilities
│   │   ├── performance.ts   # Performance monitoring
│   │   └── types.ts         # TypeScript types
│   └── tests/               # Test files
├── api/                     # Mock API endpoints
├── tailwind.config.js       # Tailwind CSS configuration
└── postcss.config.js        # PostCSS configuration
```

## Available Scripts

- `npm run dev`: Start the development server
- `npm run build`: Build the application for production
- `npm run start`: Start the production server
- `npm run test`: Run tests
- `npm run lint`: Run ESLint

## Key Components

### MetricsChart

The `MetricsChart` component visualizes time-series data using Recharts. It supports different time ranges (hour, day, week) and provides interactive tooltips.

### StatusCards

The `StatusCards` component displays system status updates with color-coded indicators (healthy, warning, error) and relative timestamps.

### DataGrid

The `DataGrid` component presents tabular data with search and sort functionality. It's optimized for performance with large datasets.

### ThemeProvider

The `ThemeProvider` manages the application's theme (dark/light) based on user preference and system settings.

### ErrorBoundary

The `ErrorBoundary` component catches JavaScript errors anywhere in the component tree and displays a fallback UI instead of crashing.

## Performance Considerations

- **Code Splitting**: Components are split into smaller modules to reduce initial load time
- **Memoization**: `useMemo` and `useCallback` are used to prevent unnecessary re-renders
- **Lazy Loading**: Non-critical components are loaded on demand
- **Optimized Animations**: Animations are performance-optimized using Framer Motion
- **Bundle Size Monitoring**: Regular checks to keep bundle size minimal

## Testing

The project includes several types of tests:

- **Unit Tests**: Testing individual components in isolation
- **Integration Tests**: Testing component interactions
- **Accessibility Tests**: Ensuring WCAG compliance using jest-axe
- **Performance Tests**: Measuring component render times

Run tests with:

```bash
npm run test
```

## Accessibility

The dashboard is built with accessibility in mind:

- Semantic HTML structure
- ARIA attributes where necessary
- Keyboard navigation support
- Color contrast compliance
- Screen reader compatibility

## Browser Support

The dashboard supports all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Learn More

For more detailed information about the implementation, architecture decisions, and performance optimizations, see the [DOCUMENTATION.md](./DOCUMENTATION.md) file.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
