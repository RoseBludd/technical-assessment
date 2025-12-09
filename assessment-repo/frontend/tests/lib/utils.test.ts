import {
  formatDate,
  formatRelativeTime,
  calculateChange,
  getStatusColor,
} from "@/lib/utils";

describe("utils", () => {
  describe("formatDate", () => {
    it("formats date string correctly", () => {
      const dateString = "2024-01-15T10:30:00Z";
      const formatted = formatDate(dateString);
      expect(formatted).toMatch(/Jan/);
      expect(formatted).toMatch(/15/);
    });
  });

  describe("formatRelativeTime", () => {
    it("formats seconds ago", () => {
      const date = new Date(Date.now() - 30 * 1000).toISOString();
      const result = formatRelativeTime(date);
      expect(result).toContain("seconds ago");
    });

    it("formats minutes ago", () => {
      const date = new Date(Date.now() - 5 * 60 * 1000).toISOString();
      const result = formatRelativeTime(date);
      expect(result).toContain("minutes ago");
    });
  });

  describe("calculateChange", () => {
    it("calculates percentage change correctly", () => {
      expect(calculateChange(110, 100)).toBe(10);
      expect(calculateChange(90, 100)).toBe(-10);
    });

    it("handles zero previous value", () => {
      expect(calculateChange(100, 0)).toBe(100);
      expect(calculateChange(0, 0)).toBe(0);
    });
  });

  describe("getStatusColor", () => {
    it("returns correct color for healthy", () => {
      expect(getStatusColor("healthy")).toContain("green");
    });

    it("returns correct color for warning", () => {
      expect(getStatusColor("warning")).toContain("yellow");
    });

    it("returns correct color for error", () => {
      expect(getStatusColor("error")).toContain("red");
    });
  });
});
