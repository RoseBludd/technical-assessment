import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import StatusCards from './StatusCards';
import { getStatus } from '@/lib/api-client';

jest.mock('@/lib/api-client');

const mockStatuses = [
  {
    id: '1',
    status: 'healthy' as const,
    message: 'All systems operational',
    timestamp: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    status: 'warning' as const,
    message: 'High CPU utilization',
    timestamp: '2024-01-01T01:00:00Z',
  },
];

describe('StatusCards', () => {
  beforeEach(() => {
    (getStatus as jest.Mock).mockResolvedValue(mockStatuses);
  });

  it('renders status cards', async () => {
    render(<StatusCards />);
    
    await waitFor(() => {
      expect(screen.getByText('System Status')).toBeInTheDocument();
    });
    
    expect(screen.getByText('All systems operational')).toBeInTheDocument();
    expect(screen.getByText('High CPU utilization')).toBeInTheDocument();
  });

  it('displays correct status colors', async () => {
    const { container } = render(<StatusCards />);
    
    await waitFor(() => {
      const healthyCard = container.querySelector('.bg-green-100');
      expect(healthyCard).toBeInTheDocument();
    });
  });
});

