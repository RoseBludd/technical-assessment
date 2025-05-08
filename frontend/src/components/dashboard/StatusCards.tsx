'use client';

import { motion } from 'framer-motion';
import { StatusCardsProps, StatusCardProps } from '@/lib/types';
import { formatRelativeTime } from '@/lib/api';
import Loading from '../ui/Loading';

export default function StatusCards({ statuses, isLoading = false }: StatusCardsProps) {
  if (isLoading) return <Loading />;

  return (
    <div className="dashboard-card">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">System Status</h2>
      <div className="space-y-3">
        {statuses.map((status, index) => (
          <motion.div
            key={status.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <StatusCard status={status} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function StatusCard({ status }: StatusCardProps) {
  const statusClasses = {
    healthy: 'status-healthy',
    warning: 'status-warning',
    error: 'status-error'
  };

  const statusIcons = {
    healthy: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
      </svg>
    ),
    warning: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
    error: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
      </svg>
    )
  };

  return (
    <div className={`p-3 rounded-lg flex items-center ${statusClasses[status.status]}`}>
      <div className="flex-shrink-0 mr-3">
        {statusIcons[status.status]}
      </div>
      <div className="flex-1">
        <p className="font-medium">{status.message}</p>
        <p className="text-sm opacity-80">{formatRelativeTime(status.timestamp)}</p>
      </div>
    </div>
  );
}
