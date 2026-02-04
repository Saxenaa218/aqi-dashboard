import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import HistoryChart from './HistoryChart';
import rootReducer from '../../redux/reducer';
import { mockHistoryObject } from '../../../utils/testUtils';

// Mock Highcharts and HighchartsReact
jest.mock('highcharts', () => ({
  chart: jest.fn(),
}));

jest.mock('highcharts-react-official', () => {
  return ({ options, ref }: any) => (
    <div data-testid="highcharts-mock">
      <div data-testid="chart-title">{options.title?.text}</div>
      <div data-testid="chart-series-count">{options.series?.length || 0}</div>
      {options.series?.map((series: any, index: number) => (
        <div key={index} data-testid={`series-${series.name}`}>
          <div data-testid={`series-name`}>{series.name}</div>
          <div data-testid={`series-data`}>{JSON.stringify(series.data)}</div>
        </div>
      ))}
      <div data-testid="chart-categories">{JSON.stringify(options.xAxis?.categories)}</div>
    </div>
  );
});

// Mock the getTimeForChart utility function
jest.mock('../../utils', () => ({
  getTimeForChart: jest.fn((timeStamp: number) => {
    const time = new Date(timeStamp);
    return `${time.getHours()}:${time.getMinutes().toString().padStart(2, '0')}:${time.getSeconds().toString().padStart(2, '0')}`;
  }),
}));

const createMockStore = (initialState: any) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  });
};

describe('HistoryChart Component', () => {
  const renderWithProvider = (initialState: any) => {
    const store = createMockStore(initialState);
    return render(
      <Provider store={store}>
        <HistoryChart />
      </Provider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(screen.getByText('Historical AQI Trends')).toBeInTheDocument();
    expect(screen.getByTestId('highcharts-mock')).toBeInTheDocument();
  });

  it('should display chart title correctly', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('chart-title')).toHaveTextContent('Cities with AQI History');
  });

  it('should render no series when historyObject is empty', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('chart-series-count')).toHaveTextContent('0');
  });

  it('should create series for each city in historyObject', () => {
    const initialState = { historyObject: mockHistoryObject };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('chart-series-count')).toHaveTextContent('3');
    expect(screen.getByTestId('series-Delhi')).toBeInTheDocument();
    expect(screen.getByTestId('series-Mumbai')).toBeInTheDocument();
    expect(screen.getByTestId('series-Bengaluru')).toBeInTheDocument();
  });

  it('should display correct AQI data for each city', () => {
    const initialState = { historyObject: mockHistoryObject };
    renderWithProvider(initialState);
    
    // Check Delhi data
    const delhiSeries = screen.getByTestId('series-Delhi');
    const delhiData = JSON.parse(delhiSeries.querySelector('[data-testid="series-data"]')?.textContent || '[]');
    expect(delhiData).toEqual([303.9955573644944, 303.0473196100626]);
    
    // Check Mumbai data
    const mumbaiSeries = screen.getByTestId('series-Mumbai');
    const mumbaiData = JSON.parse(mumbaiSeries.querySelector('[data-testid="series-data"]')?.textContent || '[]');
    expect(mumbaiData).toEqual([180.4532880409185]);
    
    // Check Bengaluru data
    const bengaluruSeries = screen.getByTestId('series-Bengaluru');
    const bengaluruData = JSON.parse(bengaluruSeries.querySelector('[data-testid="series-data"]')?.textContent || '[]');
    expect(bengaluruData).toEqual([90.23942071701057]);
  });

  it('should generate correct time categories', () => {
    const initialState = { historyObject: mockHistoryObject };
    renderWithProvider(initialState);
    
    const categories = JSON.parse(screen.getByTestId('chart-categories').textContent || '[]');
    
    // Should have timestamps for all data points
    expect(categories.length).toBeGreaterThan(0);
    
    // Categories should be formatted times
    categories.forEach((category: string) => {
      expect(typeof category).toBe('string');
      expect(category).toMatch(/^\d{1,2}:\d{2}:\d{2}$/); // HH:MM:SS format
    });
  });

  it('should have correct section structure and styling', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    const chartSection = container.querySelector('.history-chart');
    expect(chartSection).toBeInTheDocument();
    
    const heading = screen.getByText('Historical AQI Trends');
    expect(heading).toHaveClass('text-2xl', 'font-semibold', 'text-gray-800', 'mb-4');
    
    const chartContainer = container.querySelector('.bg-white.rounded-lg.p-4');
    expect(chartContainer).toBeInTheDocument();
  });

  it('should handle city with single data point', () => {
    const singlePointHistoryObject = {
      'Kolkata': [
        {
          city: 'Kolkata',
          aqi: 120.5,
          timeStamp: 1640995200000,
        },
      ],
    };
    
    const initialState = { historyObject: singlePointHistoryObject };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('chart-series-count')).toHaveTextContent('1');
    expect(screen.getByTestId('series-Kolkata')).toBeInTheDocument();
    
    const kolkataSeries = screen.getByTestId('series-Kolkata');
    const kolkataData = JSON.parse(kolkataSeries.querySelector('[data-testid="series-data"]')?.textContent || '[]');
    expect(kolkataData).toEqual([120.5]);
  });

  it('should handle city with multiple data points', () => {
    const multiPointHistoryObject = {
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
    
    const initialState = { historyObject: multiPointHistoryObject };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('chart-series-count')).toHaveTextContent('1');
    
    const chennaiSeries = screen.getByTestId('series-Chennai');
    const chennaiData = JSON.parse(chennaiSeries.querySelector('[data-testid="series-data"]')?.textContent || '[]');
    expect(chennaiData).toEqual([100.0, 110.0, 115.0]);
  });

  it('should use getTimeForChart utility for timestamp formatting', () => {
    const { getTimeForChart } = require('../../utils');
    
    const initialState = { historyObject: mockHistoryObject };
    renderWithProvider(initialState);
    
    // Verify that getTimeForChart was called for each timestamp
    expect(getTimeForChart).toHaveBeenCalledTimes(
      Object.values(mockHistoryObject).reduce((acc, cityData: any) => acc + cityData.length, 0)
    );
  });

  it('should handle chart configuration correctly', () => {
    const initialState = { historyObject: mockHistoryObject };
    renderWithProvider(initialState);
    
    // The mock should render the highcharts component with correct props
    const highchartsMock = screen.getByTestId('highcharts-mock');
    expect(highchartsMock).toBeInTheDocument();
  });

  it('should update chart when historyObject changes', () => {
    const { rerender } = renderWithProvider({ historyObject: {} });
    
    expect(screen.getByTestId('chart-series-count')).toHaveTextContent('0');
    
    rerender(
      <Provider store={createMockStore({ historyObject: mockHistoryObject })}>
        <HistoryChart />
      </Provider>
    );
    
    expect(screen.getByTestId('chart-series-count')).toHaveTextContent('3');
  });

  it('should handle malformed historyObject gracefully', () => {
    const malformedHistoryObject = {
      'CityWithEmptyArray': [],
    };
    
    const initialState = { historyObject: malformedHistoryObject };
    
    expect(() => renderWithProvider(initialState)).not.toThrow();
    expect(screen.getByText('Historical AQI Trends')).toBeInTheDocument();
  });
});