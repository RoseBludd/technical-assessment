import { render, screen, waitFor } from '@testing-library/react';
import Dashboard from './page';
import { getMetrics, getStatus } from '@/lib/api';

// Mock the API functions
jest.mock('@/lib/api', () => ({
  getMetrics: jest.fn(),
  getStatus: jest.fn(),
  formatTimestamp: jest.fn((timestamp) => timestamp),
  formatRelativeTime: jest.fn((timestamp) => '5 minutes ago'),
}));

// Mock the components
jest.mock('@/components/charts/MetricsChart', () => ({
  __esModule: true,
  default: ({ data, timeRange, onTimeRangeChange }: any) => (
    <div data-testid="metrics-chart">
      <span>Metrics Chart</span>
      <span>Time Range: {timeRange}</span>
      <button onClick={() => onTimeRangeChange('hour')}>Change Range</button>
    </div>
  ),
}));

jest.mock('@/components/dashboard/StatusCards', () => ({
  __esModule: true,
  default: ({ statuses }: any) => (
    <div data-testid="status-cards">
      <span>Status Cards</span>
      <span>Status Count: {statuses.length}</span>
    </div>
  ),
}));

jest.mock('@/components/dashboard/DataGrid', () => ({
  __esModule: true,
  default: ({ data, searchTerm, onSearchChange }: any) => (
    <div data-testid="data-grid">
      <span>Data Grid</span>
      <span>Data Count: {data.length}</span>
      <span>Search Term: {searchTerm}</span>
      <input 
        data-testid="search-input" 
        value={searchTerm} 
        onChange={(e) => onSearchChange(e.target.value)} 
      />
    </div>
  ),
}));

jest.mock('@/components/layout/DashboardLayout', () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-testid="dashboard-layout">{children}</div>,
}));

jest.mock('@/components/dashboard/PerformanceMonitor', () => ({
  __esModule: true,
  default: () => <div data-testid="performance-monitor">Performance Monitor</div>,
}));

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    h1: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
    p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
  },
}));

describe('Dashboard Page', () => {
  const mockMetricsData = [
    { timestamp: '2023-01-01T12:00:00Z', value: 100 },
    { timestamp: '2023-01-01T13:00:00Z', value: 150 },
  ];
  
  const mockStatusData = [
    {
      id: '1',
      status: 'healthy',
      message: 'All systems operational',
      timestamp: '2023-01-01T12:00:00Z',
    },
  ];
  
  beforeEach(() => {
    jest.clearAllMocks();
    (getMetrics as jest.Mock).mockResolvedValue(mockMetricsData);
    (getStatus as jest.Mock).mockResolvedValue(mockStatusData);
  });
  
  it('renders the dashboard with data', async () => {
    render(<Dashboard />);
    
    // Check if the title is rendered
    expect(screen.getByText('Dashboard Overview')).toBeInTheDocument();
    
    // Wait for data to be loaded
    await waitFor(() => {
      expect(getMetrics).toHaveBeenCalledWith('day');
      expect(getStatus).toHaveBeenCalled();
    });
    
    // Check if components are rendered with data
    await waitFor(() => {
      expect(screen.getByTestId('metrics-chart')).toBeInTheDocument();
      expect(screen.getByTestId('status-cards')).toBeInTheDocument();
      expect(screen.getByTestId('data-grid')).toBeInTheDocument();
      expect(screen.getByText('Time Range: day')).toBeInTheDocument();
      expect(screen.getByText('Status Count: 1')).toBeInTheDocument();
      expect(screen.getByText('Data Count: 2')).toBeInTheDocument();
    });
  });
  
  it('handles API errors gracefully', async () => {
    (getMetrics as jest.Mock).mockRejectedValue(new Error('API Error'));
    
    render(<Dashboard />);
    
    // Wait for error to be displayed
    await waitFor(() => {
      expect(screen.getByText('Failed to load dashboard data. Please try again later.')).toBeInTheDocument();
    });
  });
});
