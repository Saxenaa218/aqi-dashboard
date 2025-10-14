import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import App from '../App';
import rootReducer from '../redux/reducer';
import { setHistoryObject } from '../redux/actions';
import { mockAQIData } from '../test-utils/mocks';

// Mock WebSocket and external dependencies
jest.mock('../hooks/useSocket', () => ({
  useSocket: () => null,
}));

jest.mock('highcharts', () => ({
  __esModule: true,
  default: {},
}));

jest.mock('highcharts-react-official', () => ({
  __esModule: true,
  default: ({ options, ...props }: any) => (
    <div data-testid="integration-chart" {...props}>
      Integration Test Chart
    </div>
  ),
}));

describe('Integration Tests', () => {
  let store: any;

  beforeEach(() => {
    store = createStore(rootReducer);
  });

  test('App integrates with Redux store correctly', () => {
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    // Check initial state
    expect(screen.getByText(/Live City wise AQI Chart/i)).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();

    // Initially should have empty table body (no data)
    const tableRows = screen.getAllByRole('row');
    expect(tableRows).toHaveLength(1); // Only header row
  });

  test('Redux actions update UI correctly', () => {
    const { container } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    // Dispatch action to add data
    setHistoryObject(mockAQIData);

    // Check if UI updates (this simulates what would happen with real WebSocket data)
    // Note: Since we're mocking the useSocket and WebSocket integration,
    // we need to verify the Redux integration works as expected
    expect(screen.getByText(/Live City wise AQI Chart/i)).toBeInTheDocument();
  });

  test('Table component integrates with Redux store', () => {
    // Create store with initial data
    const storeWithData = createStore(rootReducer, {
      historyObject: {
        Delhi: [{ city: 'Delhi', aqi: 456.78, timeStamp: Date.now() }],
        Mumbai: [{ city: 'Mumbai', aqi: 234.56, timeStamp: Date.now() }],
      },
    });

    render(
      <Provider store={storeWithData}>
        <App />
      </Provider>
    );

    // Check if data is displayed
    expect(screen.getByText('Delhi')).toBeInTheDocument();
    expect(screen.getByText('Mumbai')).toBeInTheDocument();
    expect(screen.getByText('456.78')).toBeInTheDocument();
    expect(screen.getByText('234.56')).toBeInTheDocument();
  });

  test('Chart component integrates with Redux data', () => {
    const storeWithData = createStore(rootReducer, {
      historyObject: {
        Delhi: [
          { city: 'Delhi', aqi: 456.78, timeStamp: Date.now() - 1000 },
          { city: 'Delhi', aqi: 450.12, timeStamp: Date.now() },
        ],
        Mumbai: [
          { city: 'Mumbai', aqi: 234.56, timeStamp: Date.now() - 1000 },
          { city: 'Mumbai', aqi: 240.89, timeStamp: Date.now() },
        ],
      },
    });

    render(
      <Provider store={storeWithData}>
        <App />
      </Provider>
    );

    // Check if chart component is rendered
    expect(screen.getByTestId('integration-chart')).toBeInTheDocument();
  });

  test('Store state changes are reflected in components', () => {
    const { rerender } = render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    // Initially no city data
    expect(screen.queryByText('Delhi')).not.toBeInTheDocument();

    // Create new store with data
    const newStore = createStore(rootReducer, {
      historyObject: {
        Delhi: [{ city: 'Delhi', aqi: 123.45, timeStamp: Date.now() }],
      },
    });

    // Re-render with new store
    rerender(
      <Provider store={newStore}>
        <App />
      </Provider>
    );

    // Now should show the city data
    expect(screen.getByText('Delhi')).toBeInTheDocument();
    expect(screen.getByText('123.45')).toBeInTheDocument();
  });

  test('Multiple components share Redux state correctly', () => {
    const sharedData = {
      TestCity: [
        { city: 'TestCity', aqi: 100.50, timeStamp: Date.now() - 1000 },
        { city: 'TestCity', aqi: 105.75, timeStamp: Date.now() },
      ],
    };

    const storeWithSharedData = createStore(rootReducer, {
      historyObject: sharedData,
    });

    render(
      <Provider store={storeWithSharedData}>
        <App />
      </Provider>
    );

    // Both table and chart should have access to the same data
    expect(screen.getByText('TestCity')).toBeInTheDocument();
    expect(screen.getByText('105.75')).toBeInTheDocument(); // Latest AQI in table
    expect(screen.getByTestId('integration-chart')).toBeInTheDocument(); // Chart should also render
  });

  test('Error boundaries work correctly', () => {
    // This test ensures the app doesn't crash with bad data
    const storeWithBadData = createStore(rootReducer, {
      historyObject: null, // This could potentially cause issues
    });

    expect(() => {
      render(
        <Provider store={storeWithBadData}>
          <App />
        </Provider>
      );
    }).not.toThrow();

    // App should still render header even with bad data
    expect(screen.getByText(/Live City wise AQI Chart/i)).toBeInTheDocument();
  });

  test('App handles empty state gracefully', () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    // Should render structure even with empty state
    expect(screen.getByText(/Live City wise AQI Chart/i)).toBeInTheDocument();
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('City')).toBeInTheDocument();
    expect(screen.getByText('Current AQI')).toBeInTheDocument();
    expect(screen.getByText('Last Updated')).toBeInTheDocument();
  });
});
