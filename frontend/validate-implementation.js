#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const chalk = require("chalk");

console.log(chalk.bold("\n🔍 Validating Frontend Implementation\n"));

const requirements = [
  {
    name: "Next.js 14 App Router Structure",
    check: () =>
      fs.existsSync("./app/layout.tsx") && fs.existsSync("./app/page.tsx"),
    severity: "critical",
  },
  {
    name: "Proper Loading States",
    check: () => {
      const files = [
        "./src/components/StatusCards.tsx",
        "./src/components/MetricsChart.tsx",
        "./src/components/DataGrid.tsx",
      ];
      return files.every((file) => {
        const content = fs.readFileSync(file, "utf8");
        return content.includes("loading") && content.includes("animate-pulse");
      });
    },
    severity: "critical",
  },
  {
    name: "Error Boundaries",
    check: () => fs.existsSync("./src/components/ErrorBoundary.tsx"),
    severity: "critical",
  },
  {
    name: "TypeScript Usage",
    check: () => fs.existsSync("./tsconfig.json"),
    severity: "critical",
  },
  {
    name: "Responsive Design",
    check: () => {
      const files = [
        "./src/components/StatusCards.tsx",
        "./src/components/MetricsChart.tsx",
        "./src/components/DataGrid.tsx",
      ];
      return files.every((file) => {
        const content = fs.readFileSync(file, "utf8");
        return (
          content.includes("sm:") ||
          content.includes("md:") ||
          content.includes("lg:")
        );
      });
    },
    severity: "critical",
  },
  {
    name: "Dark/Light Mode",
    check: () => fs.existsSync("./src/components/ThemeToggle.tsx"),
    severity: "critical",
  },
  {
    name: "Retry Logic",
    check: () => {
      const utilsExists = fs.existsSync("./lib/fetch-utils.ts");
      if (!utilsExists) return false;

      const content = fs.readFileSync("./lib/fetch-utils.ts", "utf8");
      return content.includes("retry") && content.includes("maxRetries");
    },
    severity: "critical",
  },
  {
    name: "Caching Strategy",
    check: () => {
      const utilsExists = fs.existsSync("./lib/fetch-utils.ts");
      if (!utilsExists) return false;

      const content = fs.readFileSync("./lib/fetch-utils.ts", "utf8");
      return content.includes("cache") && content.includes("Cache");
    },
    severity: "critical",
  },
  {
    name: "Performance Documentation",
    check: () => fs.existsSync("./PERFORMANCE.md"),
    severity: "high",
  },
  {
    name: "Performance Monitoring",
    check: () => fs.existsSync("./src/components/PerformanceMonitor.tsx"),
    severity: "high",
  },
  {
    name: "Debounced Search",
    check: () => {
      const hooksExists = fs.existsSync("./lib/hooks.ts");
      if (!hooksExists) return false;

      const content = fs.readFileSync("./lib/hooks.ts", "utf8");
      return content.includes("useDebounce");
    },
    severity: "medium",
  },
];

let passedCount = 0;
let failedCount = 0;

requirements.forEach((req) => {
  let passed = false;

  try {
    passed = req.check();
  } catch (error) {
    console.error(chalk.gray(`Error checking ${req.name}:`), error.message);
  }

  if (passed) {
    console.log(`${chalk.green("✓")} ${req.name}`);
    passedCount++;
  } else {
    const severityColor =
      req.severity === "critical"
        ? chalk.red
        : req.severity === "high"
        ? chalk.yellow
        : chalk.gray;

    console.log(
      `${chalk.red("✗")} ${req.name} ${severityColor(`[${req.severity}]`)}`
    );
    failedCount++;
  }
});

console.log("\n" + chalk.bold("Summary:"));
console.log(`${chalk.green(`✓ ${passedCount} requirements passed`)}`);
if (failedCount > 0) {
  console.log(`${chalk.red(`✗ ${failedCount} requirements failed`)}`);
}

console.log("\n" + chalk.bold("Result:"));
if (failedCount === 0) {
  console.log(
    chalk.green("🎉 All requirements have been successfully implemented!")
  );
} else {
  console.log(
    chalk.yellow(
      "⚠️ Some requirements need attention. Please address the failing checks above."
    )
  );
}

console.log("\n");

process.exit(failedCount === 0 ? 0 : 1);
