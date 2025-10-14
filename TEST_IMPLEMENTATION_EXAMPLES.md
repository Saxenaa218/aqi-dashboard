# Test Implementation Examples for AQI Dashboard

## Sample Test Files

### 1. Utility Functions Test
```typescript
// src/utils/__tests__/functions.test.ts
import { getAQIColorClass, getTimeForChart } from '../functions';

describe('getAQIColorClass', () => {
  test('returns "green" for AQI 0-50', () => {
    expect(getAQIColorClass(0)).toBe('green');
    expect(getAQIColorClass(25)).toBe('green');
    expect(getAQIColorClass(50)).toBe('green');
  });

  test('returns "light-green" for AQI 51-100', () => {
    expect(getAQIColorClass(51)).toBe('light-green');
    expect(getAQIColorClass(75)).toBe('light-green');
    expect(getAQIColorClass(100)).toBe('light-green');
  });

  test('returns "yellow" for AQI 101-200', () => {
    expect(getAQIColorClass(101)).toBe('yellow');
    expect(getAQIColorClass(150)).toBe('yellow');
    expect(getAQIColorClass(200)).toBe('yellow');
  });

  test('returns "orange" for AQI 201-300', () => {
    expect(getAQIColorClass(201)).toBe('orange');
    expect(getAQIColorClass(250)).toBe('orange');
    expect(getAQIColorClass(300)).toBe('orange');
  });

  test('returns "red" for AQI 301-400', () => {
    expect(getAQIColorClass(301)).toBe('red');
    expect(getAQIColorClass(350)).toBe('red');
    expect(getAQIColorClass(400)).toBe('red');
  });

  test('returns "dark-red" for AQI 401-500', () => {
    expect(getAQIColorClass(401)).toBe('dark-red');
    expect(getAQIColorClass(450)).toBe('dark-red');
    expect(getAQIColorClass(500)).toBe('dark-red');
  });

  test('returns empty string for invalid values', () => {
    expect(getAQIColorClass(-1)).toBe('');
    expect(getAQIColorClass(501)).toBe('');
  });
});

describe('getTimeForChart', () => {
  test('formats timestamp correctly', () => {
    // January 1, 2022 14:30:45 UTC
    const timestamp = 1641046245000;
    const result = getTimeForChart(timestamp);
    // Note: This test assumes local timezone. You may need to mock Date or use UTC methods
    expect(result).toMatch(/\d{1,2}:\d{2}:\d{2} (am|pm)/);
  });

  test('pads minutes with zero when needed', () => {
    // Mock a time with single digit minutes
    const mockDate = new Date(2022, 0, 1, 14, 5, 30);
    jest.spyOn(global, 'Date').mockImplementation(() => mockDate as any);
    
    const result = getTimeForChart(mockDate.getTime());
    expect(result).toContain('05');
    
    jest.restoreAllMocks();
  });
});
```

### 2. Redux Tests
```typescript
// src/redux/__tests__/reducer.test.ts
import rootReducer from '../reducer';
import { StateTypes } from '../types';
import { SET_HISTORY_DATA } from '../../utils';

describe('rootReducer', () => {
  const initialState: StateTypes = {
    historyObject: {}
  };

  test('returns initial state', () => {
    expect(rootReducer(undefined, { type: 'UNKNOWN_ACTION', payload: null }))
      .toEqual(initialState);
  });

  test('handles SET_HISTORY_DATA', () => {
    const mockHistoryData = {
      Delhi: [{ city: 'Delhi', aqi: 100, timeStamp: 123456 }],
      Mumbai: [{ city: 'Mumbai', aqi: 80, timeStamp: 123456 }]
    };

    const action = {
      type: SET_HISTORY_DATA,
      payload: mockHistoryData
    };

    const expectedState = {
      historyObject: mockHistoryData
    };

    expect(rootReducer(initialState, action)).toEqual(expectedState);
  });
});
```

### 3. Component Tests
```typescript
// src/components/Table/__tests__/Table.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import Table from '../Table';
import rootReducer from '../../../redux/reducer';

// Mock Redux store helper
const createMockStore = (initialState: any) => {
  return createStore(rootReducer, initialState);
};

describe('Table Component', () => {
  test('renders table headers correctly', () => {
    const mockStore = createMockStore({ historyObject: {} });
    
    render(
      <Provider store={mockStore}>
        <Table />
      </Provider>
    );

    expect(screen.getByText('City')).toBeInTheDocument();
    expect(screen.getByText('Current AQI')).toBeInTheDocument();
    expect(screen.getByText('Last Updated')).toBeInTheDocument();
  });

  test('displays AQI data when available', () => {
    const mockHistoryData = {
      Delhi: [
        { city: 'Delhi', aqi: 150, timeStamp: 1641046245000 }
      ],
      Mumbai: [
        { city: 'Mumbai', aqi: 80, timeStamp: 1641046245000 }
      ]
    };

    const mockStore = createMockStore({ historyObject: mockHistoryData });
    
    render(
      <Provider store={mockStore}>
        <Table />
      </Provider>
    );

    expect(screen.getByText('Delhi')).toBeInTheDocument();
    expect(screen.getByText('Mumbai')).toBeInTheDocument();
    expect(screen.getByText('150')).toBeInTheDocument();
    expect(screen.getByText('80')).toBeInTheDocument();
  });

  test('handles empty data gracefully', () => {
    const mockStore = createMockStore({ historyObject: {} });
    
    render(
      <Provider store={mockStore}>
        <Table />
      </Provider>
    );

    // Should only show headers, no data rows
    const rows = screen.getAllByRole('row');
    expect(rows).toHaveLength(1); // Only header row
  });
});
```

### 4. Hook Tests
```typescript
// src/hooks/__tests__/useSocket.test.ts
import { renderHook, cleanup } from '@testing-library/react';
import { useSocket } from '../useSocket';

// Mock WebSocket
class MockWebSocket {
  constructor(public url: string) {}
  close = jest.fn();
}

global.WebSocket = MockWebSocket as any;

describe('useSocket hook', () => {
  afterEach(() => {
    cleanup();
    jest.clearAllMocks();
  });

  test('creates WebSocket connection on mount', () => {
    const { result } = renderHook(() => useSocket());
    
    expect(result.current).toBeInstanceOf(MockWebSocket);
    expect((result.current as any).url).toBe('wss://city-ws.herokuapp.com');
  });

  test('closes WebSocket connection on unmount', () => {
    const { unmount } = renderHook(() => useSocket());
    
    unmount();
    
    expect(MockWebSocket.prototype.close).toHaveBeenCalledTimes(1);
  });
});
```

### 5. Integration Test Example
```typescript
// src/__tests__/integration.test.tsx
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';

// Mock WebSocket
const mockWebSocket = {
  onmessage: null as any,
  close: jest.fn()
};

global.WebSocket = jest.fn(() => mockWebSocket) as any;

describe('App Integration Tests', () => {
  test('renders complete app and handles WebSocket data', async () => {
    render(<App />);

    // Check if main components are rendered
    expect(screen.getByText('Live City wise AQI Chart (Air Quality Index)')).toBeInTheDocument();
    
    // Simulate WebSocket message
    const mockData = {
      Delhi: [{ city: 'Delhi', aqi: 120, timeStamp: Date.now() }]
    };

    // Trigger WebSocket message
    if (mockWebSocket.onmessage) {
      mockWebSocket.onmessage({
        data: JSON.stringify(mockData)
      } as MessageEvent);
    }

    // Wait for data to be processed and displayed
    await waitFor(() => {
      expect(screen.getByText('Delhi')).toBeInTheDocument();
    });
  });
});
```

## Test Setup Files

### Jest Configuration (package.json addition)
```json
{
  "scripts": {
    "test": "react-scripts test",
    "test:coverage": "npm test -- --coverage --watchAll=false",
    "test:ci": "CI=true npm test -- --coverage --watchAll=false"
  },
  "jest": {
    "collectCoverageFrom": [
      "src/**/*.{ts,tsx}",
      "!src/**/*.d.ts",
      "!src/index.tsx",
      "!src/reportWebVitals.ts"
    ],
    "coverageThreshold": {
      "global": {
        "branches": 80,
        "functions": 80,
        "lines": 80,
        "statements": 80
      }
    }
  }
}
```

### Test Setup File
```typescript
// src/setupTests.ts (already exists, can be extended)
import '@testing-library/jest-dom';

// Mock Highcharts to avoid rendering issues in tests
jest.mock('highcharts-react-official', () => {
  return {
    __esModule: true,
    default: ({ options }: any) => <div data-testid="mock-chart">{JSON.stringify(options)}</div>
  };
});

// Mock WebSocket globally
global.WebSocket = class MockWebSocket {
  constructor(public url: string) {}
  close = jest.fn();
  onmessage: ((event: MessageEvent) => void) | null = null;
} as any;
```

## Running the Tests

### Basic Test Commands
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in CI mode
npm run test:ci

# Run specific test file
npm test -- Table.test.tsx

# Run tests matching pattern
npm test -- --testNamePattern="AQI"
```

### Test Coverage Goals
- Overall coverage: 80%+
- Critical functions: 100%
- Components: 85%+
- Redux logic: 95%+

This implementation plan provides concrete examples of how to test each part of the AQI Dashboard application, ensuring comprehensive coverage of all functionality.
