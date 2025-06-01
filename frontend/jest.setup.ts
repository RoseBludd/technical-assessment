import "@testing-library/jest-dom";

// Mock requestAnimationFrame
global.requestAnimationFrame = jest.fn((cb) => {
  cb(0);

  return 0;
});

// Mock global CSS imports to prevent errors in Jest
jest.mock("@/styles/globals.css", () => ({}));

// Mock Next.js font imports
jest.mock("next/font/google", () => ({
  Inter: () => ({ className: "mock-inter" }),
}));

// Mock Next.js router
jest.mock("next/router", () => ({
  useRouter() {
    return {
      route: "/",
      pathname: "",
      query: "",
      asPath: "",
      push: jest.fn(),
      replace: jest.fn(),
    };
  },
}));

// Polyfill ResizeObserver for recharts and other libraries
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserver;
