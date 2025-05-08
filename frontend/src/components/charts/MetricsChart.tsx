'use client';

import { useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from 'recharts';
import { MetricsChartProps } from '@/lib/types';
import Loading from '../ui/Loading';

export default function MetricsChart({ 
  data, 
  isLoading = false, 
  timeRange,
  onTimeRangeChange 
}: MetricsChartProps) {
  
  const formattedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      formattedTime: new Date(item.timestamp).toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        ...(timeRange !== 'hour' && {
          month: 'short',
          day: 'numeric'
        })
      })
    }));
  }, [data, timeRange]);

  if (isLoading) return <Loading />;

  return (
    <div className="dashboard-card h-[400px]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2 sm:mb-0">
          Metrics Over Time
        </h2>
        <div className="flex space-x-2">
          <TimeRangeButton 
            label="Hour" 
            active={timeRange === 'hour'} 
            onClick={() => onTimeRangeChange('hour')} 
          />
          <TimeRangeButton 
            label="Day" 
            active={timeRange === 'day'} 
            onClick={() => onTimeRangeChange('day')} 
          />
          <TimeRangeButton 
            label="Week" 
            active={timeRange === 'week'} 
            onClick={() => onTimeRangeChange('week')} 
          />
        </div>
      </div>
      
      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={formattedData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.1} />
            <XAxis 
              dataKey="formattedTime" 
              tick={{ fill: '#6B7280' }}
              tickMargin={10}
              axisLine={{ stroke: '#374151', opacity: 0.3 }}
            />
            <YAxis 
              tick={{ fill: '#6B7280' }}
              axisLine={{ stroke: '#374151', opacity: 0.3 }}
              tickMargin={10}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(17, 24, 39, 0.8)', 
                border: 'none',
                borderRadius: '0.5rem',
                color: '#F3F4F6',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
              }}
              labelStyle={{ color: '#F3F4F6', fontWeight: 'bold', marginBottom: '0.5rem' }}
              itemStyle={{ color: '#38BDF8' }}
            />
            <Legend wrapperStyle={{ paddingTop: '10px' }} />
            <Line
              type="monotone"
              dataKey="value"
              name="Value"
              stroke="#0EA5E9"
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 2, fill: '#0EA5E9' }}
              activeDot={{ r: 6, strokeWidth: 0, fill: '#0EA5E9' }}
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

interface TimeRangeButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

function TimeRangeButton({ label, active, onClick }: TimeRangeButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 text-sm rounded-md transition-colors ${
        active 
          ? 'bg-primary-500 text-white' 
          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
      }`}
    >
      {label}
    </button>
  );
}
