import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import DataGrid from './DataGrid';
import type { TimeSeriesData } from '@/api/mock-data';

const mockData: TimeSeriesData[] = [
  { timestamp: '2024-01-01T00:00:00Z', value: 100 },
  { timestamp: '2024-01-01T01:00:00Z', value: 150 },
  { timestamp: '2024-01-01T02:00:00Z', value: 120 },
];

describe('DataGrid', () => {
  it('renders data table', () => {
    render(<DataGrid data={mockData} />);
    expect(screen.getByText('Data Table')).toBeInTheDocument();
    expect(screen.getByText('100')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
  });

  it('filters data by search term', () => {
    render(<DataGrid data={mockData} />);
    const searchInput = screen.getByPlaceholderText('Search...');
    
    fireEvent.change(searchInput, { target: { value: '150' } });
    expect(screen.getByText('150')).toBeInTheDocument();
    expect(screen.queryByText('100')).not.toBeInTheDocument();
  });

  it('sorts data by column', () => {
    render(<DataGrid data={mockData} />);
    const valueHeader = screen.getByText('Value');
    
    fireEvent.click(valueHeader);
    const rows = screen.getAllByRole('row');
    // After sorting ascending, the first data row should have value 100 (lowest)
    expect(rows[1]).toHaveTextContent('100');
    
    // Click again to sort descending
    fireEvent.click(valueHeader);
    const rowsDesc = screen.getAllByRole('row');
    // After sorting descending, the first data row should have value 150 (highest)
    expect(rowsDesc[1]).toHaveTextContent('150');
  });

  it('shows no data message when filtered results are empty', () => {
    render(<DataGrid data={mockData} />);
    const searchInput = screen.getByPlaceholderText('Search...');
    
    fireEvent.change(searchInput, { target: { value: 'nonexistent' } });
    expect(screen.getByText('No data found')).toBeInTheDocument();
  });
});

