import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Table from './Table';
import rootReducer from '../../redux/reducer';
import { mockHistoryObject } from '../../utils/testUtils';

// Mock TableRow component to simplify testing
jest.mock('./components/TableRow', () => {
  return ({ itm }: { itm: any }) => (
    <tr data-testid={`tablerow-${itm.city}`}>
      <td>{itm.city}</td>
      <td>{itm.aqi}</td>
      <td>{new Date(itm.timeStamp).toLocaleString()}</td>
    </tr>
  );
});

const createMockStore = (initialState: any) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  });
};

describe('Table Component', () => {
  const renderWithProvider = (initialState: any) => {
    const store = createMockStore(initialState);
    return render(
      <Provider store={store}>
        <Table />
      </Provider>
    );
  };

  it('should render without crashing', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    expect(screen.getByText('Current AQI Data')).toBeInTheDocument();
  });

  it('should display table headings correctly', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(screen.getByText('City')).toBeInTheDocument();
    expect(screen.getByText('Current AQI')).toBeInTheDocument();
    expect(screen.getByText('Last Updated')).toBeInTheDocument();
  });

  it('should display no data message when historyObject is empty', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    // Should have table header but no table rows
    expect(screen.getByText('Current AQI Data')).toBeInTheDocument();
    expect(screen.queryByTestId(/tablerow-/)).not.toBeInTheDocument();
  });

  it('should display data for each city in historyObject', () => {
    const initialState = { historyObject: mockHistoryObject };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('tablerow-Delhi')).toBeInTheDocument();
    expect(screen.getByTestId('tablerow-Mumbai')).toBeInTheDocument();
    expect(screen.getByTestId('tablerow-Bengaluru')).toBeInTheDocument();
  });

  it('should display latest AQI data for each city', () => {
    const initialState = { historyObject: mockHistoryObject };
    renderWithProvider(initialState);
    
    // Delhi's latest data should be the last item in the array
    const delhiLatest = mockHistoryObject.Delhi[mockHistoryObject.Delhi.length - 1];
    expect(screen.getByText(delhiLatest.aqi.toString())).toBeInTheDocument();
    
    // Mumbai's latest data
    const mumbaiLatest = mockHistoryObject.Mumbai[mockHistoryObject.Mumbai.length - 1];
    expect(screen.getByText(mumbaiLatest.aqi.toString())).toBeInTheDocument();
    
    // Bengaluru's latest data
    const bengaluruLatest = mockHistoryObject.Bengaluru[mockHistoryObject.Bengaluru.length - 1];
    expect(screen.getByText(bengaluruLatest.aqi.toString())).toBeInTheDocument();
  });

  it('should have correct table structure and styling', () => {
    const initialState = { historyObject: mockHistoryObject };
    const { container } = renderWithProvider(initialState);
    
    const tableSection = container.querySelector('.table');
    expect(tableSection).toBeInTheDocument();
    
    const heading = screen.getByText('Current AQI Data');
    expect(heading).toHaveClass('text-2xl', 'font-semibold', 'text-gray-800', 'mb-4');
    
    const table = container.querySelector('table');
    expect(table).toHaveClass('w-full', 'border-collapse', 'bg-white', 'rounded-lg', 'shadow-sm');
    
    const tableContainer = container.querySelector('.overflow-x-auto');
    expect(tableContainer).toBeInTheDocument();
  });

  it('should render table headers with correct styling', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    const headers = container.querySelectorAll('th');
    expect(headers).toHaveLength(3);
    
    headers.forEach((header) => {
      expect(header).toHaveClass('px-6', 'py-3', 'text-left', 'text-xs', 'font-medium', 'text-gray-500', 'uppercase', 'tracking-wider', 'border-b');
    });
  });

  it('should handle cities with single data point', () => {
    const singleDataHistoryObject = {
      'Kolkata': [
        {
          city: 'Kolkata',
          aqi: 120.5,
          timeStamp: 1640995200000,
        },
      ],
    };
    
    const initialState = { historyObject: singleDataHistoryObject };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('tablerow-Kolkata')).toBeInTheDocument();
    expect(screen.getByText('120.5')).toBeInTheDocument();
  });

  it('should handle cities with multiple data points', () => {
    const multiDataHistoryObject = {
      'Chennai': [
        {
          city: 'Chennai',
          aqi: 100.0,
          timeStamp: 1640995200000,
        },
        {
          city: 'Chennai',
          aqi: 110.0,
          timeStamp: 1640995201000,
        },
        {
          city: 'Chennai',
          aqi: 115.0,
          timeStamp: 1640995202000,
        },
      ],
    };
    
    const initialState = { historyObject: multiDataHistoryObject };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('tablerow-Chennai')).toBeInTheDocument();
    // Should show the latest AQI (115.0)
    expect(screen.getByText('115')).toBeInTheDocument();
  });

  it('should generate unique keys for table rows', () => {
    const initialState = { historyObject: mockHistoryObject };
    const { container } = renderWithProvider(initialState);
    
    const rows = container.querySelectorAll('[data-testid^="tablerow-"]');
    expect(rows).toHaveLength(3);
    
    // Each row should have a unique key
    const cities = Array.from(rows).map(row => row.getAttribute('data-testid'));
    const uniqueCities = [...new Set(cities)];
    expect(uniqueCities).toHaveLength(3);
  });

  it('should handle malformed historyObject gracefully', () => {
    const malformedHistoryObject = {
      'CityWithEmptyArray': [],
    };
    
    const initialState = { historyObject: malformedHistoryObject };
    
    // Should not crash and still render the table structure
    expect(() => renderWithProvider(initialState)).not.toThrow();
    expect(screen.getByText('Current AQI Data')).toBeInTheDocument();
  });
});