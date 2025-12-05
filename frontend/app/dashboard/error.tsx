"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="p-6 text-red-600 space-y-4">
      <h2>Something went wrong.</h2>
      <button
        className="bg-red-600 text-white px-4 py-2 rounded"
        onClick={() => reset()}
      >
        Retry
      </button>
    </div>
  );
}
