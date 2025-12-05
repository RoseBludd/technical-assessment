"use client";

export default function TimeRangeSelector({
  range,
  setRange,
}: {
  range: "hour" | "day" | "week";
  setRange: (value: any) => void;
}) {
  return (
    <select
      className="
        p-2 border rounded
        bg-white text-gray-900
        border-gray-300
        dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600
        focus:outline-none focus:ring-2 focus:ring-blue-500
      "
      value={range}
      onChange={(e) => setRange(e.target.value)}
    >
      <option value="hour">Last Hour</option>
      <option value="day">Last 24 Hours</option>
      <option value="week">Last 7 Days</option>
    </select>
  );
}
