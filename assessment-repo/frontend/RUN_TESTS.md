# How to Run Tests

## ✅ Correct Way to Run Tests

**You must run tests from the `assessment-repo/frontend` directory!**

### Option 1: From Frontend Directory (Recommended)

```bash
# Navigate to frontend directory
cd assessment-repo\frontend

# Install dependencies (if not already installed)
npm install

# Run tests
npm test
```

### Option 2: From Root Directory

If you want to run tests from the root, use:

```bash
npm run test:frontend
```

This will automatically navigate to the frontend directory and run tests.

## 📋 Available Test Commands (from frontend directory)

```bash
cd assessment-repo\frontend

# Run all tests once
npm test

# Run tests in watch mode (auto-reload on file changes)
npm run test:watch

# Run tests with coverage report
npm run test:coverage

# CI mode (single run with coverage)
npm run test:ci
```

## ⚠️ Common Issues

### Error: "jest-environment-jsdom cannot be found"

**Solution:**
1. Make sure you're in the `assessment-repo/frontend` directory
2. Run `npm install` to install all dependencies
3. Then run `npm test`

### Error: "Module not found"

**Solution:**
- Verify you're running from `assessment-repo/frontend` directory
- Check that `node_modules` folder exists
- Run `npm install` again

## 📁 Test Files

All test files are in: `assessment-repo/frontend/tests/`

- `tests/components/` - Component tests
- `tests/lib/` - Utility function tests

## ✅ Verify Installation

Check that these exist:
- `assessment-repo/frontend/node_modules/` folder
- `assessment-repo/frontend/package.json` with test dependencies
- `assessment-repo/frontend/jest.config.js`


