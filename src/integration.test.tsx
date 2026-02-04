import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Home from '../pages/Home';
import rootReducer from '../redux/reducer';
import { MockWebSocket, mockAQIData, mockHistoryObject } from '../utils/testUtils';
import { SET_HISTORY_DATA } from '../utils';

// Mock WebSocket globally
global.WebSocket = MockWebSocket as any;

// Mock Highcharts components
jest.mock('highcharts-react-official', () => {
  return ({ options }: any) => (
    <div data-testid="highcharts-mock">
      <div data-testid="chart-title">{options.title?.text}</div>
      <div data-testid="chart-series-count">{options.series?.length || 0}</div>
    </div>
  );
});

// Mock TailwindTest component
jest.mock('./components/TailwindTest', () => {
  return () => <div data-testid="tailwind-test">Tailwind Test Component</div>;
});

// Mock getTimeForChart utility
jest.mock('../utils', () => ({
  getTimeForChart: jest.fn((timeStamp: number) => {
    const time = new Date(timeStamp);
    return `${time.getHours()}:${time.getMinutes().toString().padStart(2, '0')}:${time.getSeconds().toString().padStart(2, '0')}`;
  }),
}));

describe('Integration Tests - Data Flow', () => {
  let store: ReturnType<typeof configureStore>;
  let mockSocket: MockWebSocket;

  const renderWithProvider = () => {
    return render(
      <Provider store={store}>
        <Home />
      </Provider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
    store = configureStore({
      reducer: rootReducer,
      preloadedState: { historyObject: {} },
    });
  });

  describe('WebSocket to Redux State Flow', () => {
    it('should update Redux store when WebSocket message is received', async () => {
      renderWithProvider();
      
      // Get the WebSocket instance from the useSocket hook
      await waitFor(() => {
        expect(MockWebSocket).toHaveBeenCalledWith('wss://city-ws.herokuapp.com');
      });
      
      // Simulate WebSocket message
      const mockData = { Delhi: mockAQIData.slice(0, 1) };
      const messageEvent = { data: JSON.stringify(mockData) };
      
      // Find the onmessage handler and call it
      mockSocket = MockWebSocket.mock.instances[0];
      if (mockSocket.onmessage) {
        mockSocket.onmessage(messageEvent);
      }
      
      // Check if Redux state was updated
      await waitFor(() => {
        const state = store.getState();
        expect(state.historyObject).toEqual(mockData);
      });
    });

    it('should trigger component re-render when Redux state changes', async () => {
      renderWithProvider();
      
      // Initially, no chart series should be present
      expect(screen.getByTestId('chart-series-count')).toHaveTextContent('0');
      
      // Simulate WebSocket message
      const mockData = mockHistoryObject;
      const messageEvent = { data: JSON.stringify(mockData) };
      
      mockSocket = MockWebSocket.mock.instances[0];
      if (mockSocket.onmessage) {
        mockSocket.onmessage(messageEvent);
      }
      
      // Chart should update with new data
      await waitFor(() => {
        expect(screen.getByTestId('chart-series-count')).toHaveTextContent('3');
      });
    });

    it('should handle multiple WebSocket messages correctly', async () => {
      renderWithProvider();
      
      mockSocket = MockWebSocket.mock.instances[0];
      
      // Send first message
      const firstMessage = { Delhi: [mockAQIData[0]] };
      if (mockSocket.onmessage) {
        mockSocket.onmessage({ data: JSON.stringify(firstMessage) });
      }
      
      await waitFor(() => {
        const state = store.getState();
        expect(state.historyObject).toEqual(firstMessage);
        expect(screen.getByTestId('chart-series-count')).toHaveTextContent('1');
      });
      
      // Send second message
      const secondMessage = { Mumbai: [mockAQIData[1]] };
      if (mockSocket.onmessage) {
        mockSocket.onmessage({ data: JSON.stringify(secondMessage) });
      }
      
      await waitFor(() => {
        const state = store.getState();
        expect(state.historyObject.Delhi).toBeDefined();
        expect(state.historyObject.Mumbai).toBeDefined();
        expect(screen.getByTestId('chart-series-count')).toHaveTextContent('2');
      });
    });
  });

  describe('Component Integration', () => {
    it('should display latest AQI data in table when Redux state updates', async () => {
      renderWithProvider();
      
      mockSocket = MockWebSocket.mock.instances[0];
      
      // Send WebSocket message
      const mockData = mockHistoryObject;
      const messageEvent = { data: JSON.stringify(mockData) };
      
      if (mockSocket.onmessage) {
        mockSocket.onmessage(messageEvent);
      }
      
      // Check if table updates (mocked TableRow should show city names)
      await waitFor(() => {
        const state = store.getState();
        expect(state.historyObject).toEqual(mockData);
      });
      
      // Verify components are present and integrated
      expect(screen.getByTestId('table-component')).toBeInTheDocument();
      expect(screen.getByTestId('history-chart-component')).toBeInTheDocument();
    });

    it('should handle empty historyObject state gracefully', () => {
      const emptyStore = configureStore({
        reducer: rootReducer,
        preloadedState: { historyObject: {} },
      });
      
      render(
        <Provider store={emptyStore}>
          <Home />
        </Provider>
      );
      
      expect(screen.getByText('Historical AQI Trends')).toBeInTheDocument();
      expect(screen.getByTestId('chart-series-count')).toHaveTextContent('0');
    });

    it('should maintain data consistency across components', async () => {
      renderWithProvider();
      
      mockSocket = MockWebSocket.mock.instances[0];
      
      // Send WebSocket message with test data
      const testData = {
        'TestCity': [
          { city: 'TestCity', aqi: 150.5, timeStamp: 1640995200000 },
          { city: 'TestCity', aqi: 160.3, timeStamp: 1640995201000 },
        ],
      };
      
      if (mockSocket.onmessage) {
        mockSocket.onmessage({ data: JSON.stringify(testData) });
      }
      
      await waitFor(() => {
        const state = store.getState();
        expect(state.historyObject.TestCity).toHaveLength(2);
      });
      
      // Both components should reflect the same data
      expect(screen.getByTestId('table-component')).toBeInTheDocument();
      expect(screen.getByTestId('history-chart-component')).toBeInTheDocument();
    });
  });

  describe('Real-time Updates', () => {
    it('should update both table and chart when new data arrives', async () => {
      renderWithProvider();
      
      mockSocket = MockWebSocket.mock.instances[0];
      
      // Initial data
      const initialData = { Delhi: [mockAQIData[0]] };
      if (mockSocket.onmessage) {
        mockSocket.onmessage({ data: JSON.stringify(initialData) });
      }
      
      await waitFor(() => {
        expect(screen.getByTestId('chart-series-count')).toHaveTextContent('1');
      });
      
      // Additional data
      const additionalData = { Mumbai: [mockAQIData[1]] };
      if (mockSocket.onmessage) {
        mockSocket.onmessage({ data: JSON.stringify(additionalData) });
      }
      
      await waitFor(() => {
        expect(screen.getByTestId('chart-series-count')).toHaveTextContent('2');
      });
    });

    it('should handle WebSocket connection lifecycle', async () => {
      renderWithProvider();
      
      // WebSocket should be created
      await waitFor(() => {
        expect(MockWebSocket).toHaveBeenCalledWith('wss://city-ws.herokuapp.com');
      });
      
      mockSocket = MockWebSocket.mock.instances[0];
      expect(mockSocket).toBeDefined();
    });
  });

  describe('Error Handling', () => {
    it('should handle malformed WebSocket messages gracefully', async () => {
      renderWithProvider();
      
      mockSocket = MockWebSocket.mock.instances[0];
      
      // Send malformed JSON
      if (mockSocket.onmessage) {
        expect(() => {
          mockSocket.onmessage({ data: 'invalid json' });
        }).not.toThrow();
      }
      
      // Should still render components
      expect(screen.getByText('Historical AQI Trends')).toBeInTheDocument();
    });

    it('should handle empty WebSocket messages', async () => {
      renderWithProvider();
      
      mockSocket = MockWebSocket.mock.instances[0];
      
      // Send empty message
      if (mockSocket.onmessage) {
        mockSocket.onmessage({ data: '{}' });
      }
      
      // Should still render components
      expect(screen.getByText('Historical AQI Trends')).toBeInTheDocument();
    });
  });

  describe('State Persistence', () => {
    it('should maintain state across component re-renders', async () => {
      const { rerender } = renderWithProvider();
      
      mockSocket = MockWebSocket.mock.instances[0];
      
      // Send data
      const testData = { Delhi: [mockAQIData[0]] };
      if (mockSocket.onmessage) {
        mockSocket.onmessage({ data: JSON.stringify(testData) });
      }
      
      await waitFor(() => {
        const state = store.getState();
        expect(state.historyObject.Delhi).toBeDefined();
      });
      
      // Re-render component
      rerender(
        <Provider store={store}>
          <Home />
        </Provider>
      );
      
      // State should persist
      expect(screen.getByTestId('chart-series-count')).toHaveTextContent('1');
    });
  });
});