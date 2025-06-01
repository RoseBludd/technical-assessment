const formatTimestamp = (ts: string | number | Date): string => {
  const date = typeof ts === "string" || typeof ts === "number" ? new Date(ts) : ts;

  if (isNaN(date.getTime())) return String(ts);

  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

const timeAgo = (ts: string | number | Date): string => {
  const date = typeof ts === "string" || typeof ts === "number" ? new Date(ts) : ts;
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (isNaN(diff)) return ""; // Invalid date

  if (diff <= 0) return "just now";

  if (diff < 60) return `${diff}s ago`; // less than a minute

  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`; // less than an hour

  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`; // less than a day

  return `${Math.floor(diff / 86400)}d ago`; // more than a day
};

export { formatTimestamp, timeAgo };
