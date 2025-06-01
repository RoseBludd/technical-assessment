import fetchWithRetry from "@/lib/data-fetch";

describe("fetchWithRetry", () => {
  it("returns data on first try", async () => {
    const fn = jest.fn().mockResolvedValue("ok");
    const result = await fetchWithRetry(fn, { retries: 2, retryDelay: 1 });

    expect(result).toBe("ok");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("retries on failure and succeeds", async () => {
    const fn = jest.fn().mockRejectedValueOnce(new Error("fail")).mockResolvedValueOnce("ok");
    const result = await fetchWithRetry(fn, { retries: 2, retryDelay: 1 });

    expect(result).toBe("ok");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("throws after all retries fail", async () => {
    const fn = jest.fn().mockRejectedValue(new Error("fail"));

    await expect(fetchWithRetry(fn, { retries: 1, retryDelay: 1 })).rejects.toThrow("fail");

    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("uses default retry options if none are provided", async () => {
    const fn = jest.fn().mockRejectedValue(new Error("fail"));

    await expect(fetchWithRetry(fn)).rejects.toThrow("fail");

    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("uses default retryDelay if only retries is provided in options", async () => {
    const fn = jest.fn().mockRejectedValue(new Error("fail"));

    await expect(fetchWithRetry(fn, { retries: 1 })).rejects.toThrow("fail");

    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("uses default retries if only retryDelay is provided in options", async () => {
    const fn = jest.fn().mockRejectedValue(new Error("fail"));

    await expect(fetchWithRetry(fn, { retryDelay: 1 })).rejects.toThrow("fail");

    expect(fn).toHaveBeenCalledTimes(3);
  });
});
