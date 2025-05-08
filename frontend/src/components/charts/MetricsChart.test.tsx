import { render, screen, fireEvent } from '@testing-library/react';
import MetricsChart from './MetricsChart';
import { TimeSeriesData } from '@/lib/types';

// Mock the recharts library
jest.mock('recharts', () => {
  const OriginalModule = jest.requireActual('recharts');
  return {
    ...OriginalModule,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="responsive-container">{children}</div>
    ),
    LineChart: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="line-chart">{children}</div>
    ),
    Line: () => <div data-testid="chart-line" />,
    XAxis: () => <div data-testid="x-axis" />,
    YAxis: () => <div data-testid="y-axis" />,
    CartesianGrid: () => <div data-testid="cartesian-grid" />,
    Tooltip: () => <div data-testid="tooltip" />,
    Legend: () => <div data-testid="legend" />,
  };
});

describe('MetricsChart', () => {
  const mockData: TimeSeriesData[] = [
    { timestamp: '2023-01-01T12:00:00Z', value: 100 },
    { timestamp: '2023-01-01T13:00:00Z', value: 150 },
    { timestamp: '2023-01-01T14:00:00Z', value: 120 },
  ];

  const mockProps = {
    data: mockData,
    isLoading: false,
    timeRange: 'day' as const,
    onTimeRangeChange: jest.fn(),
  };

  it('renders the chart with data', () => {
    render(<MetricsChart {...mockProps} />);
    
    // Check if the chart title is rendered
    expect(screen.getByText('Metrics Over Time')).toBeInTheDocument();
    
    // Check if the time range buttons are rendered
    expect(screen.getByText('Hour')).toBeInTheDocument();
    expect(screen.getByText('Day')).toBeInTheDocument();
    expect(screen.getByText('Week')).toBeInTheDocument();
    
    // Check if chart components are rendered
    expect(screen.getByTestId('responsive-container')).toBeInTheDocument();
    expect(screen.getByTestId('line-chart')).toBeInTheDocument();
    expect(screen.getByTestId('chart-line')).toBeInTheDocument();
  });

  it('shows loading state when isLoading is true', () => {
    render(<MetricsChart {...mockProps} isLoading={true} />);
    
    // Check if loading indicator is shown
    expect(screen.getByText('Loading data...')).toBeInTheDocument();
  });

  it('calls onTimeRangeChange when time range button is clicked', () => {
    render(<MetricsChart {...mockProps} />);
    
    // Click on the 'Hour' button
    fireEvent.click(screen.getByText('Hour'));
    
    // Check if onTimeRangeChange was called with 'hour'
    expect(mockProps.onTimeRangeChange).toHaveBeenCalledWith('hour');
  });
});
