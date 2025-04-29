import { render, screen, fireEvent } from '@testing-library/react';
import SelectTimeRange from './SelectTimeRange';
import { useRouter } from 'next/navigation';

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

// Mock custom select components
jest.mock('./ui/select', () => ({
  Select: ({ children, onValueChange, defaultValue }: any) => (
    <div data-testid="mock-select" data-default-value={defaultValue}>
      <button 
        onClick={() => onValueChange && onValueChange('day')} 
        data-testid="mock-select-button"
      >
        Select
      </button>
      {children}
    </div>
  ),
  SelectTrigger: ({ children, className, 'aria-label': ariaLabel }: any) => (
    <div 
      data-testid="mock-select-trigger"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  ),
  SelectContent: ({ children }: any) => (
    <div data-testid="mock-select-content">
      {children}
    </div>
  ),
  SelectItem: ({ children, value }: any) => (
    <div 
      data-testid="mock-select-item"
      data-value={value}
    >
      {children}
    </div>
  ),
  SelectValue: ({ placeholder }: any) => (
    <div data-testid="mock-select-value" data-placeholder={placeholder}>
      {placeholder}
    </div>
  ),
}));

describe('SelectTimeRange', () => {
  const mockReplace = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      replace: mockReplace,
    });
  });

  it('renders with default value', () => {
    render(<SelectTimeRange defaultValue="day" />);
    const select = screen.getByTestId('mock-select');
    expect(select).toHaveAttribute('data-default-value', 'day');
  });

  it('renders select trigger with correct classes and aria-label', () => {
    render(<SelectTimeRange defaultValue="day" />);
    const trigger = screen.getByTestId('mock-select-trigger');
    expect(trigger).toHaveClass('w-[160px]', 'sm:ml-auto');
    expect(trigger).toHaveAttribute('aria-label', 'Select a value');
  });

  it('renders all time range options', () => {
    render(<SelectTimeRange defaultValue="day" />);
    const items = screen.getAllByTestId('mock-select-item');
    
    expect(items).toHaveLength(3);
    expect(items[0]).toHaveAttribute('data-value', 'hour');
    expect(items[1]).toHaveAttribute('data-value', 'day');
    expect(items[2]).toHaveAttribute('data-value', 'week');
  });

  it('updates URL when value changes', () => {
    render(<SelectTimeRange defaultValue="day" />);
    const selectButton = screen.getByTestId('mock-select-button');
    
    fireEvent.click(selectButton);
    
    expect(mockReplace).toHaveBeenCalledWith('?timeRange=day', { scroll: false });
  });

  it('renders select value with placeholder', () => {
    render(<SelectTimeRange defaultValue="day" />);
    const value = screen.getByTestId('mock-select-value');
    expect(value).toHaveAttribute('data-placeholder', 'Day');
  });
});
