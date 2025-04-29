import { render, screen, within } from '@testing-library/react';
import StatusCards from './StatusCards';
import { StatusUpdate } from '../../api/mock-data';
import { formatDistanceToNow } from 'date-fns';

// Mock ScrollArea component to simplify testing
jest.mock('./ui/scroll-area', () => ({
  ScrollArea: ({ children, ...props }: { children: React.ReactNode }) => (
    <div {...props}>{children}</div>
  ),
}));

// Mock useTheme hook
const mockSetTheme = jest.fn();
jest.mock('next-themes', () => ({
  useTheme: () => ({
    theme: 'light',
    setTheme: mockSetTheme,
  }),
}));

describe('StatusCards', () => {
  const mockStatus: StatusUpdate[] = [
    {
      id: '1',
      status: 'healthy',
      message: 'All systems operational',
      timestamp: '2025-04-29T09:20:11.000Z'
    },
    {
      id: '2',
      status: 'warning',
      message: 'High CPU utilization detected',
      timestamp: '2025-04-29T09:15:11.000Z'
    },
    {
      id: '3',
      status: 'error',
      message: 'Database connection failed',
      timestamp: '2025-04-29T09:10:11.000Z'
    }
  ];

  it('renders all status cards', () => {
    render(<StatusCards status={mockStatus} />);
    
    const cards = screen.getAllByTestId('status-card');
    expect(cards).toHaveLength(mockStatus.length);
    
    cards.forEach((card, index) => {
      const { getByTestId } = within(card);
      const update = mockStatus[index];
      
      const statusText = getByTestId('status-text');
      const message = getByTestId('status-message');
      
      expect(statusText).toHaveTextContent(update.status);
      expect(message).toHaveTextContent(update.message);
    });
  });

  it('applies correct color classes for different statuses', () => {
    render(<StatusCards status={mockStatus} />);
    
    const cards = screen.getAllByTestId('status-card');
    cards.forEach((card, index) => {
      const { getByTestId } = within(card);
      const statusText = getByTestId('status-text');
      const update = mockStatus[index];
      
      if (update.status === 'healthy') {
        expect(statusText).toHaveClass('text-green-500');
      } else if (update.status === 'error') {
        expect(statusText).toHaveClass('text-red-500');
      } else if (update.status === 'warning') {
        expect(statusText).toHaveClass('text-orange-500');
      }
    });
  });

  it('renders message with correct classes', () => {
    render(<StatusCards status={mockStatus} />);
    
    const cards = screen.getAllByTestId('status-card');
    cards.forEach((card) => {
      const { getByTestId } = within(card);
      const message = getByTestId('status-message');
      expect(message).toHaveClass('flex-grow');
    });
  });

  it('renders timestamp with correct classes', () => {
    render(<StatusCards status={mockStatus} />);
    
    const cards = screen.getAllByTestId('status-card');
    cards.forEach((card, index) => {
      const { getByTestId } = within(card);
      const timestamp = getByTestId('status-timestamp');
      expect(timestamp).toHaveClass('text-muted-foreground', 'text-xs');
    });
  });

  it('renders empty state correctly', () => {
    render(<StatusCards status={[]} />);
    const container = screen.getByTestId('status-cards-container');
    expect(container.children).toHaveLength(0);
  });

  it('renders correctly in light mode', () => {
    render(<StatusCards status={mockStatus} />);
    const container = screen.getByTestId('status-cards-container');
    expect(container).toHaveClass('flex');
  });

  it('renders correctly in dark mode', () => {
    // Override the mock to return dark theme
    jest.spyOn(require('next-themes'), 'useTheme').mockImplementation(() => ({
      theme: 'dark',
      setTheme: mockSetTheme,
    }));

    render(<StatusCards status={mockStatus} />);
    const container = screen.getByTestId('status-cards-container');
    expect(container).toHaveClass('flex');
  });
});
