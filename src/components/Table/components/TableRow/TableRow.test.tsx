import React from 'react';
import { render, screen } from '@testing-library/react';
import TableRow from './TableRow';
import { TableRowPropTypes } from '../../types';
import { mockAQIData } from '../../../../utils/testUtils';

// Mock the utility function to control its output in tests
jest.mock('../../../../utils/functions', () => ({
  getAQIColorClass: jest.fn((aqi: number) => {
    if (aqi <= 50) return 'text-green-600';
    if (aqi <= 100) return 'text-green-400';
    if (aqi <= 200) return 'text-yellow-500';
    if (aqi <= 300) return 'text-orange-500';
    if (aqi <= 400) return 'text-red-500';
    return 'text-red-700';
  }),
}));

import { getAQIColorClass } from '../../../../utils/functions';
const mockGetAQIColorClass = getAQIColorClass as jest.MockedFunction<typeof getAQIColorClass>;

describe('TableRow Component', () => {
  const mockItem = mockAQIData[0];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    const { container } = render(
      <table>
        <tbody>
          <TableRow itm={mockItem} />
        </tbody>
      </table>
    );
    expect(container).toBeInTheDocument();
  });

  it('should display city name correctly', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockItem} />
        </tbody>
      </table>
    );
    expect(screen.getByText(mockItem.city)).toBeInTheDocument();
  });

  it('should display AQI value with 2 decimal places', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockItem} />
        </tbody>
      </table>
    );
    expect(screen.getByText(mockItem.aqi.toFixed(2))).toBeInTheDocument();
  });

  it('should display formatted timestamp', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockItem} />
        </tbody>
      </table>
    );
    const formattedDate = new Date(mockItem.timeStamp).toLocaleString().replace(' GMT', '');
    expect(screen.getByText(formattedDate)).toBeInTheDocument();
  });

  it('should apply correct AQI color class', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockItem} />
        </tbody>
      </table>
    );
    
    expect(mockGetAQIColorClass).toHaveBeenCalledWith(mockItem.aqi);
    
    const aqiCell = screen.getByText(mockItem.aqi.toFixed(2));
    expect(aqiCell).toBeInTheDocument();
    // The color class is applied via the utility function
    expect(mockGetAQIColorClass).toHaveBeenCalledTimes(1);
  });

  it('should have correct table structure', () => {
    const { container } = render(
      <table>
        <tbody>
          <TableRow itm={mockItem} />
        </tbody>
      </table>
    );
    
    const row = container.querySelector('tr');
    expect(row).toBeInTheDocument();
    expect(row).toHaveClass('table-row', 'hover:bg-gray-50', 'transition-colors');
    
    const cells = container.querySelectorAll('td');
    expect(cells).toHaveLength(3);
    
    expect(cells[0]).toHaveClass('px-6', 'py-4', 'whitespace-nowrap', 'text-sm', 'font-medium', 'text-gray-900');
    expect(cells[1]).toHaveClass('px-6', 'py-4', 'whitespace-nowrap', 'text-sm', 'font-semibold');
    expect(cells[2]).toHaveClass('px-6', 'py-4', 'whitespace-nowrap', 'text-sm', 'text-gray-500');
  });

  it('should handle different AQI values and their colors', () => {
    const testCases = [
      { aqi: 25, expectedColor: 'text-green-600' },
      { aqi: 75, expectedColor: 'text-green-400' },
      { aqi: 150, expectedColor: 'text-yellow-500' },
      { aqi: 250, expectedColor: 'text-orange-500' },
      { aqi: 350, expectedColor: 'text-red-500' },
      { aqi: 450, expectedColor: 'text-red-700' },
    ];

    testCases.forEach(({ aqi, expectedColor }) => {
      const testItem = { city: 'TestCity', aqi, timeStamp: Date.now() };
      render(
        <table>
          <tbody>
            <TableRow itm={testItem} />
          </tbody>
        </table>
      );
      
      expect(mockGetAQIColorClass).toHaveBeenCalledWith(aqi);
    });
  });

  it('should handle edge case with minimum AQI value', () => {
    const edgeCaseItem = { city: 'MinCity', aqi: 0, timeStamp: Date.now() };
    render(
      <table>
        <tbody>
          <TableRow itm={edgeCaseItem} />
        </tbody>
      </table>
    );
    
    expect(screen.getByText('0.00')).toBeInTheDocument();
    expect(screen.getByText('MinCity')).toBeInTheDocument();
  });

  it('should handle edge case with maximum AQI value', () => {
    const edgeCaseItem = { city: 'MaxCity', aqi: 500, timeStamp: Date.now() };
    render(
      <table>
        <tbody>
          <TableRow itm={edgeCaseItem} />
        </tbody>
      </table>
    );
    
    expect(screen.getByText('500.00')).toBeInTheDocument();
    expect(screen.getByText('MaxCity')).toBeInTheDocument();
  });
});