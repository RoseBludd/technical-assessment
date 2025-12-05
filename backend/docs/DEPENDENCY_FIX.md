# ESLint Dependency Conflict Resolution

## Issue
When running `npm install`, a peer dependency conflict occurred:
- **Problem**: `eslint@^9` was incompatible with `eslint-config-next@14.1.0`
- **Error**: `eslint-config-next@14.1.0` requires `eslint@^7.23.0 || ^8.0.0` (ESLint 7 or 8), but the project had ESLint 9 installed

## Root Cause
The `eslint-config-next` package version 14.1.0 does not support ESLint 9. It only supports ESLint versions 7.23.0+ or 8.x.

## Solution
Two changes were made to `package.json`:

### 1. Downgraded ESLint
Changed ESLint from version 9 to version 8 to match the requirements of `eslint-config-next@14.1.0`:

**Before:**
```json
"eslint": "^9"
```

**After:**
```json
"eslint": "^8.57.0"
```

### 2. Removed ESLint 9-specific Package
Removed `@eslint/eslintrc` which is only needed for ESLint 9's flat config system. ESLint 8 uses the traditional `.eslintrc` configuration format, so this package is not required.

**Before:**
```json
"@eslint/eslintrc": "^3",
```

**After:**
(Removed from devDependencies)

## Result
After these changes, `npm install` should run successfully without peer dependency conflicts. The project now uses:
- ESLint 8.57.0 (compatible with eslint-config-next@14.1.0)
- Traditional ESLint configuration format (no flat config)

## Alternative Solutions (Not Implemented)
If you need to use ESLint 9 in the future, you would need to:
1. Upgrade `eslint-config-next` to a version that supports ESLint 9 (if available)
2. Or migrate to a different ESLint configuration that supports ESLint 9's flat config system

## Date
December 5, 2025

