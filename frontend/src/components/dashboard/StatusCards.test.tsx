import { render, screen } from '@testing-library/react';
import StatusCards from './StatusCards';
import { StatusUpdate } from '@/lib/types';

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  },
}));

describe('StatusCards', () => {
  const mockStatuses: StatusUpdate[] = [
    {
      id: '1',
      status: 'healthy',
      message: 'All systems operational',
      timestamp: new Date(Date.now() - 300000).toISOString(), // 5 minutes ago
    },
    {
      id: '2',
      status: 'warning',
      message: 'High CPU utilization detected',
      timestamp: new Date(Date.now() - 900000).toISOString(), // 15 minutes ago
    },
    {
      id: '3',
      status: 'error',
      message: 'Database connection timeout',
      timestamp: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
    },
  ];

  it('renders status cards correctly', () => {
    render(<StatusCards statuses={mockStatuses} />);
    
    // Check if the component title is rendered
    expect(screen.getByText('System Status')).toBeInTheDocument();
    
    // Check if all status messages are rendered
    expect(screen.getByText('All systems operational')).toBeInTheDocument();
    expect(screen.getByText('High CPU utilization detected')).toBeInTheDocument();
    expect(screen.getByText('Database connection timeout')).toBeInTheDocument();
  });

  it('shows loading state when isLoading is true', () => {
    render(<StatusCards statuses={[]} isLoading={true} />);
    
    // Check if loading indicator is shown
    expect(screen.getByText('Loading data...')).toBeInTheDocument();
  });

  it('renders empty state when no statuses are provided', () => {
    render(<StatusCards statuses={[]} />);
    
    // Check if the component title is still rendered
    expect(screen.getByText('System Status')).toBeInTheDocument();
    
    // Check that no status messages are rendered
    expect(screen.queryByText('All systems operational')).not.toBeInTheDocument();
  });
});
