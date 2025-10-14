import React from 'react';
import { render } from '../../test-utils/test-utils';
import HistoryChart from './HistoryChart';
import { mockHistoryObject } from '../../test-utils/mocks';

// Mock Highcharts and HighchartsReact
jest.mock('highcharts', () => ({
  __esModule: true,
  default: {},
}));

jest.mock('highcharts-react-official', () => {
  return {
    __esModule: true,
    default: ({ options, ...props }: any) => (
      <div data-testid="highcharts-mock" data-options={JSON.stringify(options)} {...props}>
        Mock Highcharts Chart
      </div>
    ),
  };
});

// Mock the useSelector hook to return our mock data
jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useSelector: () => mockHistoryObject,
}));

describe('HistoryChart Component', () => {
  test('renders chart container', () => {
    const { container } = render(<HistoryChart />);
    
    const chartSection = container.querySelector('.history-chart');
    expect(chartSection).toBeInTheDocument();
  });

  test('renders Highcharts component', () => {
    const { getByTestId } = render(<HistoryChart />);
    
    const chartElement = getByTestId('highcharts-mock');
    expect(chartElement).toBeInTheDocument();
    expect(chartElement).toHaveTextContent('Mock Highcharts Chart');
  });

  test('passes correct options to Highcharts', () => {
    const { getByTestId } = render(<HistoryChart />);
    
    const chartElement = getByTestId('highcharts-mock');
    const optionsData = chartElement.getAttribute('data-options');
    
    expect(optionsData).toBeTruthy();
    
    if (optionsData) {
      const options = JSON.parse(optionsData);
      
      // Check if chart options are set correctly
      expect(options.chart.type).toBe('line');
      expect(options.title.text).toBe('Cities with AQI history');
      expect(options.yAxis.title.text).toBe('AQI (Air quality index)');
      expect(options.credits.enabled).toBe(false);
    }
  });

  test('creates series data from history object', () => {
    const { getByTestId } = render(<HistoryChart />);
    
    const chartElement = getByTestId('highcharts-mock');
    const optionsData = chartElement.getAttribute('data-options');
    
    if (optionsData) {
      const options = JSON.parse(optionsData);
      
      // Check if series are created for each city
      expect(options.series).toBeDefined();
      expect(Array.isArray(options.series)).toBe(true);
      
      // Should have series for Delhi, Mumbai, and Bangalore
      expect(options.series.length).toBe(3);
      
      // Check series names
      const seriesNames = options.series.map((s: any) => s.name);
      expect(seriesNames).toContain('Delhi');
      expect(seriesNames).toContain('Mumbai');
      expect(seriesNames).toContain('Bangalore');
    }
  });

  test('series data contains AQI values', () => {
    const { getByTestId } = render(<HistoryChart />);
    
    const chartElement = getByTestId('highcharts-mock');
    const optionsData = chartElement.getAttribute('data-options');
    
    if (optionsData) {
      const options = JSON.parse(optionsData);
      
      // Check if series contain AQI data
      const delhiSeries = options.series.find((s: any) => s.name === 'Delhi');
      if (delhiSeries) {
        expect(delhiSeries.data).toEqual([456.78, 450.12]); // Mock data AQI values
      }
      
      const mumbaiSeries = options.series.find((s: any) => s.name === 'Mumbai');
      if (mumbaiSeries) {
        expect(mumbaiSeries.data).toEqual([234.56, 240.89]);
      }
    }
  });

  test('renders without crashing when history object is empty', () => {
    // Mock useSelector to return empty object
    jest.doMock('react-redux', () => ({
      ...jest.requireActual('react-redux'),
      useSelector: () => ({}),
    }));

    const { container } = render(<HistoryChart />);
    
    const chartSection = container.querySelector('.history-chart');
    expect(chartSection).toBeInTheDocument();
  });
});
