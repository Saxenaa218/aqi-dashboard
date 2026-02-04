import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../redux/reducer';
import { StateTypes } from '../redux/types';

// Create a mock store for testing
export const createMockStore = (initialState?: Partial<StateTypes>) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  });
};

// Mock WebSocket for testing
export class MockWebSocket {
  static CONNECTING = 0;
  static OPEN = 1;
  static CLOSING = 2;
  static CLOSED = 3;

  readyState = MockWebSocket.OPEN;
  onmessage: ((event: { data: string }) => void) | null = null;
  onopen: ((event: Event) => void) | null = null;
  onclose: ((event: CloseEvent) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;

  constructor(public url: string) {}

  send(data: string) {
    // Mock send - doesn't do anything
  }

  close() {
    this.readyState = MockWebSocket.CLOSED;
    if (this.onclose) {
      this.onclose(new CloseEvent('close'));
    }
  }

  // Helper method to simulate receiving a message
  simulateMessage(data: string) {
    if (this.onmessage) {
      this.onmessage({ data });
    }
  }
}

// Mock test data
export const mockAQIData = [
  {
    city: 'Delhi',
    aqi: 303.9955573644944,
    timeStamp: 1640995200000,
  },
  {
    city: 'Mumbai',
    aqi: 180.4532880409185,
    timeStamp: 1640995200000,
  },
  {
    city: 'Bengaluru',
    aqi: 90.23942071701057,
    timeStamp: 1640995200000,
  },
];

export const mockHistoryObject = {
  Delhi: [
    {
      city: 'Delhi',
      aqi: 303.9955573644944,
      timeStamp: 1640995200000,
    },
    {
      city: 'Delhi',
      aqi: 303.0473196100626,
      timeStamp: 1640995201000,
    },
  ],
  Mumbai: [
    {
      city: 'Mumbai',
      aqi: 180.4532880409185,
      timeStamp: 1640995200000,
    },
  ],
  Bengaluru: [
    {
      city: 'Bengaluru',
      aqi: 90.23942071701057,
      timeStamp: 1640995200000,
    },
  ],
};

// Helper function to wait for async operations
export const waitForAsync = () => new Promise(resolve => setTimeout(resolve, 0));