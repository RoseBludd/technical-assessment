import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import MetricsChart from '@/components/charts/MetricsChart';
import StatusCards from '@/components/dashboard/StatusCards';
import DataGrid from '@/components/dashboard/DataGrid';
import ErrorDisplay from '@/components/ui/ErrorDisplay';

// Add jest-axe matchers
expect.extend(toHaveNoViolations);

// Mock dependencies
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

// Mock framer-motion
jest.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    tr: ({ children, ...props }: any) => <tr {...props}>{children}</tr>,
  },
}));

describe('Accessibility Tests', () => {
  it('MetricsChart has no accessibility violations', async () => {
    const mockProps = {
      data: [
        { timestamp: '2023-01-01T12:00:00Z', value: 100 },
        { timestamp: '2023-01-01T13:00:00Z', value: 150 },
      ],
      isLoading: false,
      timeRange: 'day' as const,
      onTimeRangeChange: jest.fn(),
    };
    
    const { container } = render(<MetricsChart {...mockProps} />);
    const results = await axe(container);
    
    expect(results).toHaveNoViolations();
  });
  
  it('StatusCards has no accessibility violations', async () => {
    const mockProps = {
      statuses: [
        {
          id: '1',
          status: 'healthy' as const,
          message: 'All systems operational',
          timestamp: '2023-01-01T12:00:00Z',
        },
      ],
      isLoading: false,
    };
    
    const { container } = render(<StatusCards {...mockProps} />);
    const results = await axe(container);
    
    expect(results).toHaveNoViolations();
  });
  
  it('DataGrid has no accessibility violations', async () => {
    const mockProps = {
      data: [
        { timestamp: '2023-01-01T12:00:00Z', value: 100 },
        { timestamp: '2023-01-01T13:00:00Z', value: 150 },
      ],
      isLoading: false,
      searchTerm: '',
      onSearchChange: jest.fn(),
    };
    
    const { container } = render(<DataGrid {...mockProps} />);
    const results = await axe(container);
    
    expect(results).toHaveNoViolations();
  });
  
  it('ErrorDisplay has no accessibility violations', async () => {
    const mockProps = {
      message: 'Test error message',
      onRetry: jest.fn(),
    };
    
    const { container } = render(<ErrorDisplay {...mockProps} />);
    const results = await axe(container);
    
    expect(results).toHaveNoViolations();
  });
});
