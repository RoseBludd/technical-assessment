'use client'

import { useEffect, useState } from 'react'
import { fetchMetrics, TimeSeriesData } from '@/../api/mock-data'

export default function DataGrid() {
  const [data, setData] = useState<TimeSeriesData[]>([])
  const [timeRange, setTimeRange] = useState<'hour' | 'day' | 'week'>('day')

  useEffect(() => {
    const loadData = async () => {
      const metrics = await fetchMetrics(timeRange)
      setData(metrics)
    }
    loadData()
  }, [timeRange])

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold">Metrics Data</h2>
        <select
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value as 'hour' | 'day' | 'week')}
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        >
          <option value="hour">Last Hour</option>
          <option value="day">Last 24 Hours</option>
          <option value="week">Last Week</option>
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-6 py-3">Timestamp</th>
              <th scope="col" className="px-6 py-3">Value</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr
                key={index}
                className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
              >
                <td className="px-6 py-4">
                  {new Date(item.timestamp).toLocaleString()}
                </td>
                <td className="px-6 py-4">{item.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
} 