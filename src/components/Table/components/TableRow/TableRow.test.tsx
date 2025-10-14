import React from 'react';
import { render, screen } from '../../../../test-utils/test-utils';
import TableRow from './TableRow';
import { mockSingleTableItem } from '../../../../test-utils/mocks';
import { getAQIColorClass } from '../../../../utils';

describe('TableRow Component', () => {
  test('renders table row with correct data', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockSingleTableItem} />
        </tbody>
      </table>
    );
    
    expect(screen.getByText('Delhi')).toBeInTheDocument();
    expect(screen.getByText('456.78')).toBeInTheDocument();
  });

  test('renders AQI value with correct formatting', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockSingleTableItem} />
        </tbody>
      </table>
    );
    
    // AQI should be formatted to 2 decimal places
    expect(screen.getByText('456.78')).toBeInTheDocument();
  });

  test('renders formatted timestamp', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockSingleTableItem} />
        </tbody>
      </table>
    );
    
    // Check if timestamp is converted to locale string format
    const timestampCell = screen.getByText(/2023/); // Year from timestamp
    expect(timestampCell).toBeInTheDocument();
  });

  test('applies correct AQI color class', () => {
    const { container } = render(
      <table>
        <tbody>
          <TableRow itm={mockSingleTableItem} />
        </tbody>
      </table>
    );
    
    const expectedColorClass = getAQIColorClass(mockSingleTableItem.aqi);
    const aqiCell = container.querySelector(`.${expectedColorClass}`);
    expect(aqiCell).toBeInTheDocument();
    expect(aqiCell).toHaveTextContent('456.78');
  });

  test('renders with correct CSS class', () => {
    const { container } = render(
      <table>
        <tbody>
          <TableRow itm={mockSingleTableItem} />
        </tbody>
      </table>
    );
    
    const tableRow = container.querySelector('.table-row');
    expect(tableRow).toBeInTheDocument();
  });

  test('renders all three table cells', () => {
    render(
      <table>
        <tbody>
          <TableRow itm={mockSingleTableItem} />
        </tbody>
      </table>
    );
    
    const cells = screen.getAllByRole('cell');
    expect(cells).toHaveLength(3); // City, AQI, Timestamp
  });

  test('handles different AQI values and color classes', () => {
    const testItems = [
      { city: 'Test1', aqi: 25, timeStamp: 1697030400000 }, // Should be green
      { city: 'Test2', aqi: 75, timeStamp: 1697030400000 }, // Should be light-green
      { city: 'Test3', aqi: 150, timeStamp: 1697030400000 }, // Should be yellow
      { city: 'Test4', aqi: 250, timeStamp: 1697030400000 }, // Should be orange
      { city: 'Test5', aqi: 350, timeStamp: 1697030400000 }, // Should be red
      { city: 'Test6', aqi: 450, timeStamp: 1697030400000 }, // Should be dark-red
    ];

    testItems.forEach((item) => {
      const { container } = render(
        <table>
          <tbody>
            <TableRow itm={item} />
          </tbody>
        </table>
      );
      
      const expectedColorClass = getAQIColorClass(item.aqi);
      if (expectedColorClass) {
        const aqiCell = container.querySelector(`.${expectedColorClass}`);
        expect(aqiCell).toBeInTheDocument();
      }
    });
  });
});
