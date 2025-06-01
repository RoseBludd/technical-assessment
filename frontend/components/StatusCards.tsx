import { fetchStatus } from "@/api/mock-data";
import fetchWithRetry from "@/lib/data-fetch";
import { timeAgo } from "@/lib/format-timestamp";

const statusColors = { healthy: "bg-green-500", warning: "bg-yellow-500", error: "bg-red-500" };

const StatusCards = async () => {
  const status = await fetchWithRetry(fetchStatus);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {status && status.length > 0 ? (
        status.map((s, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded shadow p-4 flex flex-col items-center"
            aria-label={`Status: ${s.status}, Message: ${s.message}, Updated ${timeAgo(s.timestamp)}`}
          >
            <span className={`w-3 h-3 rounded-full mb-2 ${statusColors[s.status]}`} aria-hidden="true"></span>
            <span className="text-2xl font-bold capitalize">{s.status}</span>
            <span className="text-gray-500">{s.message}</span>
            <span className="text-xs text-gray-400 mt-1">{timeAgo(s.timestamp)}</span>
          </div>
        ))
      ) : (
        <div className="col-span-3 text-center text-gray-400">No status data</div>
      )}
    </div>
  );
};

export default StatusCards;
