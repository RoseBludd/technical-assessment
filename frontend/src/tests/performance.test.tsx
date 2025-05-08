import { render } from '@testing-library/react';
import MetricsChart from '@/components/charts/MetricsChart';
import StatusCards from '@/components/dashboard/StatusCards';
import DataGrid from '@/components/dashboard/DataGrid';
import { trackComponentRenderTime } from '@/lib/performance';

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

// Mock performance tracking
jest.mock('@/lib/performance', () => ({
  trackComponentRenderTime: jest.fn().mockReturnValue({
    name: 'Test Component Render Time',
    value: 10,
    unit: 'ms'
  }),
  logPerformanceMetrics: jest.fn()
}));

describe('Performance Tests', () => {
  it('MetricsChart renders within acceptable time', () => {
    const mockProps = {
      data: Array(50).fill(null).map((_, i) => ({
        timestamp: new Date(2023, 0, 1, i).toISOString(),
        value: Math.floor(Math.random() * 100) + 50
      })),
      isLoading: false,
      timeRange: 'day' as const,
      onTimeRangeChange: jest.fn(),
    };
    
    const startTime = performance.now();
    render(<MetricsChart {...mockProps} />);
    const endTime = performance.now();
    
    const renderTime = endTime - startTime;
    console.log(`MetricsChart render time: ${renderTime.toFixed(2)}ms`);
    
    // Track render time using our utility
    const metric = trackComponentRenderTime('MetricsChart', startTime);
    
    // This is a loose threshold for test environments
    expect(renderTime).toBeLessThan(1000);
  });
  
  it('StatusCards renders within acceptable time', () => {
    const mockProps = {
      statuses: Array(10).fill(null).map((_, i) => ({
        id: i.toString(),
        status: ['healthy', 'warning', 'error'][i % 3] as 'healthy' | 'warning' | 'error',
        message: `Status message ${i}`,
        timestamp: new Date(2023, 0, 1, i).toISOString()
      })),
      isLoading: false,
    };
    
    const startTime = performance.now();
    render(<StatusCards {...mockProps} />);
    const endTime = performance.now();
    
    const renderTime = endTime - startTime;
    console.log(`StatusCards render time: ${renderTime.toFixed(2)}ms`);
    
    // Track render time using our utility
    const metric = trackComponentRenderTime('StatusCards', startTime);
    
    // This is a loose threshold for test environments
    expect(renderTime).toBeLessThan(500);
  });
  
  it('DataGrid renders within acceptable time with large dataset', () => {
    const mockProps = {
      data: Array(100).fill(null).map((_, i) => ({
        timestamp: new Date(2023, 0, 1, i).toISOString(),
        value: Math.floor(Math.random() * 100) + 50
      })),
      isLoading: false,
      searchTerm: '',
      onSearchChange: jest.fn(),
    };
    
    const startTime = performance.now();
    render(<DataGrid {...mockProps} />);
    const endTime = performance.now();
    
    const renderTime = endTime - startTime;
    console.log(`DataGrid render time: ${renderTime.toFixed(2)}ms`);
    
    // Track render time using our utility
    const metric = trackComponentRenderTime('DataGrid', startTime);
    
    // This is a loose threshold for test environments
    expect(renderTime).toBeLessThan(1000);
  });
});
