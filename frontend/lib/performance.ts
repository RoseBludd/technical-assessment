const markPerformance = (label: string) => {
  if (typeof performance !== "undefined" && performance.mark) {
    performance.mark(label);
  }
};

const measurePerformance = (name: string, startMark: string, endMark: string) => {
  if (typeof performance !== "undefined" && performance.measure && performance.getEntriesByName(startMark).length > 0) {
    performance.mark(endMark);
    performance.measure(name, startMark, endMark);
    const entries = performance.getEntriesByName(name);

    if (entries.length > 0) {
      console.log(`[PERF] ${name}: ${entries[0].duration.toFixed(2)}ms`);
    }

    performance.clearMarks(startMark);
    performance.clearMarks(endMark);
    performance.clearMeasures(name);
  }
};

export { markPerformance, measurePerformance };
