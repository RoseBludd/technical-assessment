# Quick Test Guide

## ✅ How to Run Tests

### Step 1: Navigate to Frontend Directory
```bash
cd assessment-repo/frontend
```

### Step 2: Install Dependencies (if not already installed)
```bash
npm install
```

This will install all test dependencies including:
- `jest-environment-jsdom` (required for React component testing)
- `@testing-library/react`
- `@testing-library/jest-dom`
- All other dependencies

### Step 3: Run Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode (auto-reload)
npm run test:watch

# Run tests with coverage report
npm run test:coverage
```

## ⚠️ Important Notes

1. **Always run tests from `assessment-repo/frontend/` directory**
   - The root directory has a different package.json
   - The frontend directory has all the test dependencies configured

2. **If you get "jest-environment-jsdom cannot be found" error:**
   ```bash
   cd assessment-repo/frontend
   npm install
   npm test
   ```

3. **Verify installation:**
   Check that `node_modules` folder exists in `assessment-repo/frontend/`

## 📋 Available Test Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode (recommended) |
| `npm run test:coverage` | Generate coverage report |
| `npm run test:ci` | CI mode with coverage |

## 🧪 What Gets Tested

- ✅ All components (DataGrid, StatusCards, MetricsChart, etc.)
- ✅ Pagination (10 items per page)
- ✅ Search and filter functionality
- ✅ Error handling
- ✅ Utility functions
- ✅ API client (caching, retry logic)

## 📁 Test Files Location

All tests are in: `assessment-repo/frontend/tests/`


