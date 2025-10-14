import React from 'react';
import { render, screen } from '../../test-utils/test-utils';
import Table from './Table';
import { mockHistoryObject } from '../../test-utils/mocks';

// Mock the useSelector hook to return our mock data
jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useSelector: () => mockHistoryObject,
}));

describe('Table Component', () => {
  test('renders table headers correctly', () => {
    render(<Table />);
    
    expect(screen.getByText('City')).toBeInTheDocument();
    expect(screen.getByText('Current AQI')).toBeInTheDocument();
    expect(screen.getByText('Last Updated')).toBeInTheDocument();
  });

  test('renders table rows for each city', () => {
    render(<Table />);
    
    // Check if cities from mock data are rendered
    expect(screen.getByText('Delhi')).toBeInTheDocument();
    expect(screen.getByText('Mumbai')).toBeInTheDocument();
    expect(screen.getByText('Bangalore')).toBeInTheDocument();
  });

  test('renders AQI values with correct formatting', () => {
    render(<Table />);
    
    // Check if AQI values are rendered (latest values from mock data)
    expect(screen.getByText('450.12')).toBeInTheDocument(); // Delhi latest
    expect(screen.getByText('240.89')).toBeInTheDocument(); // Mumbai latest
    expect(screen.getByText('120.78')).toBeInTheDocument(); // Bangalore latest
  });

  test('renders with correct table structure', () => {
    render(<Table />);
    
    const table = screen.getByRole('table');
    expect(table).toBeInTheDocument();
    
    const tableHeaders = screen.getAllByRole('columnheader');
    expect(tableHeaders).toHaveLength(3);
    
    const tableRows = screen.getAllByRole('row');
    expect(tableRows.length).toBeGreaterThan(1); // Header + data rows
  });

  test('renders table with correct CSS class', () => {
    render(<Table />);
    
    const tableSection = document.querySelector('.table');
    expect(tableSection).toBeInTheDocument();
  });
});
