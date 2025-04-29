import { render, screen, within } from '@testing-library/react';
import StatusCards from './StatusCards';
import { StatusUpdate } from '../../api/mock-data';
import { formatDistanceToNow } from 'date-fns';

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
      } else if (update.status === 'warning') {
        expect(statusText).toHaveClass('text-orange-500');
      } else if (update.status === 'error') {
        expect(statusText).toHaveClass('text-red-500');
      }
    });
  });

  it('renders timestamps for all status updates', () => {
    render(<StatusCards status={mockStatus} />);
    
    const cards = screen.getAllByTestId('status-card');
    expect(cards).toHaveLength(mockStatus.length);
    
    cards.forEach((card, index) => {
      const { getByTestId } = within(card);
      const update = mockStatus[index];
      const formattedTime = formatDistanceToNow(new Date(update.timestamp), {
        addSuffix: true,
      });
      
      const timestamp = getByTestId('status-timestamp');
      expect(timestamp).toHaveTextContent(formattedTime);
      expect(timestamp).toHaveClass('text-muted-foreground', 'text-xs');
    });
  });

  it('renders with correct layout', () => {
    render(<StatusCards status={mockStatus} />);
    
    const container = screen.getByTestId('status-cards-container');
    expect(container).toHaveClass('flex', 'lg:max-w-[250px]', 'flex-col', 'sm:flex-row', 'lg:flex-col', 'h-auto', 'w-full');
    
    const cards = screen.getAllByTestId('status-card');
    cards.forEach(card => {
      expect(card).toHaveClass('flex', 'flex-col', 'border', 'border-muted', 'p-4', 'h-auto', 'lg:h-full', 'w-full');
    });
  });

  it('renders status message with correct classes', () => {
    render(<StatusCards status={mockStatus} />);
    
    const cards = screen.getAllByTestId('status-card');
    cards.forEach((card, index) => {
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
    expect(container).toBeEmptyDOMElement();
  });
});
