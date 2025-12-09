# Testing Documentation

## Quick Start

### Start the App

```bash
cd assessment-repo/frontend
npm install --legacy-peer-deps
npm run dev
```

The app will be available at `http://localhost:3000`

### Run Tests

```bash
cd assessment-repo/frontend
npm install
npm test
```

### Test Commands

- `npm test` - Run all tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate coverage report

## Test Structure

Tests are located in the `tests/` directory:

- `tests/components/` - Component tests
- `tests/lib/` - Utility function tests

## What's Tested

- **Components**: DataGrid, StatusCards, MetricsChart, Tabs, Pagination, ThemeToggle, Loading, ErrorDisplay
- **Utilities**: API client, helper functions

## Notes

- Tests use Jest with jsdom environment
- Path aliases (`@/`) are configured in `jest.config.js`
- Setup mocks are in `jest.setup.js`
