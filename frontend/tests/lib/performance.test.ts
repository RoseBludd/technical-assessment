/**
 * @jest-environment node
 */
import { markPerformance, measurePerformance } from "@/lib/performance";

describe("performance utilities", () => {
  let originalPerformance: Performance;

  beforeEach(() => {
    originalPerformance = global.performance;
    const mockPerf = {
      mark: jest.fn(),
      measure: jest.fn(),
      getEntriesByName: jest.fn(),
      clearMarks: jest.fn(),
      clearMeasures: jest.fn(),
    } as unknown as Performance;
    global.performance = mockPerf;
  });

  afterEach(() => {
    global.performance = originalPerformance;
    jest.clearAllMocks();
  });

  describe("markPerformance", () => {
    it("calls performance.mark with the label", () => {
      markPerformance("test-label");
      expect(global.performance.mark).toHaveBeenCalledWith("test-label");
    });

    it("does nothing if performance is undefined", () => {
      global.performance = undefined as unknown as Performance;
      expect(() => markPerformance("test-label")).not.toThrow();
    });
  });

  describe("measurePerformance", () => {
    it("measures and logs duration if startMark exists and measure entry is found", () => {
      const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
      (global.performance.getEntriesByName as jest.Mock)
        .mockImplementationOnce(() => [{}]) // for startMark
        .mockImplementationOnce(() => [{ duration: 42.42 }]); // for measure

      measurePerformance("test-measure", "start", "end");

      expect(global.performance.mark).toHaveBeenCalledWith("end");
      expect(global.performance.measure).toHaveBeenCalledWith("test-measure", "start", "end");
      expect(logSpy).toHaveBeenCalledWith("[PERF] test-measure: 42.42ms");
      expect(global.performance.clearMarks).toHaveBeenCalledWith("start");
      expect(global.performance.clearMarks).toHaveBeenCalledWith("end");
      expect(global.performance.clearMeasures).toHaveBeenCalledWith("test-measure");
      logSpy.mockRestore();
    });

    it("measures but does not log duration if measure entry is not found", () => {
      const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
      (global.performance.getEntriesByName as jest.Mock)
        .mockImplementationOnce(() => [{}]) // for startMark
        .mockImplementationOnce(() => []); // for measure (empty array)

      measurePerformance("test-measure-no-entry", "start-no-entry", "end-no-entry");

      expect(global.performance.mark).toHaveBeenCalledWith("end-no-entry");
      expect(global.performance.measure).toHaveBeenCalledWith(
        "test-measure-no-entry",
        "start-no-entry",
        "end-no-entry"
      );
      expect(logSpy).not.toHaveBeenCalled(); // Log should not be called
      expect(global.performance.clearMarks).toHaveBeenCalledWith("start-no-entry");
      expect(global.performance.clearMarks).toHaveBeenCalledWith("end-no-entry");
      expect(global.performance.clearMeasures).toHaveBeenCalledWith("test-measure-no-entry");
      logSpy.mockRestore();
    });

    it("does nothing if startMark does not exist", () => {
      (global.performance.getEntriesByName as jest.Mock).mockReturnValueOnce([]);
      measurePerformance("test-measure", "start", "end");
      expect(global.performance.mark).not.toHaveBeenCalledWith("end");
      expect(global.performance.measure).not.toHaveBeenCalled();
    });

    it("does nothing if performance is undefined", () => {
      global.performance = undefined as unknown as Performance;
      expect(() => measurePerformance("test", "a", "b")).not.toThrow();
    });
  });
});
