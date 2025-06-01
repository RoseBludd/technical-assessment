import { formatTimestamp, timeAgo } from "@/lib/format-timestamp";

describe("formatTimestamp", () => {
  it("formats ISO string", () => {
    const ts = "2024-06-01T12:00:00Z";
    expect(formatTimestamp(ts)).toMatch(/\d{4}/);
  });

  it("formats Date object", () => {
    const date = new Date("2024-06-01T12:00:00Z");
    expect(formatTimestamp(date)).toMatch(/Jun/);
  });

  it("returns input for invalid date", () => {
    expect(formatTimestamp("not-a-date")).toBe("not-a-date");
  });
});

describe("timeAgo", () => {
  it("returns 'just now' for current time", () => {
    const now = new Date();
    expect(timeAgo(now)).toBe("just now");
  });

  it("returns seconds ago for less than a minute", () => {
    const now = new Date();
    const past = new Date(now.getTime() - 30 * 1000); // 30 seconds ago
    expect(timeAgo(past)).toBe("30s ago");
  });

  it("returns minutes ago for less than an hour", () => {
    const now = new Date();
    const past = new Date(now.getTime() - 5 * 60 * 1000); // 5 minutes ago
    expect(timeAgo(past)).toBe("5m ago");
  });

  it("returns hours ago for less than a day", () => {
    const now = new Date();
    const past = new Date(now.getTime() - 3 * 60 * 60 * 1000); // 3 hours ago
    expect(timeAgo(past)).toBe("3h ago");
  });

  it("returns days ago for more than a day", () => {
    const now = new Date();
    const past = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000); // 2 days ago
    expect(timeAgo(past)).toBe("2d ago");
  });

  it("returns empty string for invalid date", () => {
    expect(timeAgo("not-a-date")).toBe("");
  });
});
