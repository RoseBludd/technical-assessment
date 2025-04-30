import { fetchStatus, StatusUpdate } from '@/../api/mock-data'

const statusColors = {
  healthy: 'bg-green-500',
  warning: 'bg-yellow-500',
  error: 'bg-red-500',
} as const

export default async function StatusCards() {
  const statusUpdates = await fetchStatus()

  return (
    <>
      {statusUpdates.map((update: StatusUpdate) => (
        <div
          key={update.id}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6"
        >
          <div className="flex items-center space-x-4">
            <div className={`w-3 h-3 rounded-full ${statusColors[update.status]}`} />
            <div>
              <h3 className="text-lg font-semibold capitalize">{update.status}</h3>
              <p className="text-gray-600 dark:text-gray-300">{update.message}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {new Date(update.timestamp).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ))}
    </>
  )
} 