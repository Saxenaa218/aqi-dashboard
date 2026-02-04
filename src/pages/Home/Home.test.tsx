import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import Home from './Home';
import rootReducer from '../../redux/reducer';
import { MockWebSocket } from '../../utils/testUtils';

// Mock the useSocket hook
jest.mock('../../hooks', () => ({
  useSocket: jest.fn(() => mockWebSocket),
}));

// Mock the setHistoryObject action
jest.mock('../../redux', () => ({
  setHistoryObject: jest.fn(),
}));

// Mock TailwindTest component
jest.mock('../../components/TailwindTest', () => {
  return () => <div data-testid="tailwind-test">Tailwind Test Component</div>;
});

// Mock Table component
jest.mock('../../components/Table', () => {
  return () => <div data-testid="table-component">Table Component</div>;
});

// Mock HistoryChart component
jest.mock('../../components/HistoryChart', () => {
  return () => <div data-testid="history-chart-component">History Chart Component</div>;
});

const createMockStore = (initialState: any) => {
  return configureStore({
    reducer: rootReducer,
    preloadedState: initialState,
  });
};

// Create a mock WebSocket instance
const mockWebSocket = new MockWebSocket('ws://localhost:8080');

describe('Home Component', () => {
  const renderWithProvider = (initialState: any) => {
    const store = createMockStore(initialState);
    return render(
      <Provider store={store}>
        <Home />
      </Provider>
    );
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(screen.getByText('Live City wise AQI Chart')).toBeInTheDocument();
  });

  it('should display the main header correctly', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(screen.getByText('Live City wise AQI Chart')).toBeInTheDocument();
    expect(screen.getByText('Air Quality Index')).toBeInTheDocument();
  });

  it('should render all child components', () => {
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(screen.getByTestId('tailwind-test')).toBeInTheDocument();
    expect(screen.getByTestId('table-component')).toBeInTheDocument();
    expect(screen.getByTestId('history-chart-component')).toBeInTheDocument();
  });

  it('should call useSocket hook', () => {
    const { useSocket } = require('../../hooks');
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(useSocket).toHaveBeenCalled();
  });

  it('should set up WebSocket message handler when socket is available', () => {
    const { setHistoryObject } = require('../../redux');
    const { useSocket } = require('../../hooks');
    
    // Mock a WebSocket with message handler capability
    const mockSocketWithMessage = {
      onmessage: null,
    };
    
    useSocket.mockReturnValue(mockSocketWithMessage);
    
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    expect(mockSocketWithMessage.onmessage).toBeDefined();
    expect(typeof mockSocketWithMessage.onmessage).toBe('function');
  });

  it('should set up WebSocket message handler that calls setHistoryObject', () => {
    const { setHistoryObject } = require('../../redux');
    const { useSocket } = require('../../hooks');
    
    const mockSocketWithMessage = {
      onmessage: null,
    };
    
    useSocket.mockReturnValue(mockSocketWithMessage);
    
    const initialState = { historyObject: {} };
    renderWithProvider(initialState);
    
    // Simulate a WebSocket message
    const mockData = { Delhi: [{ city: 'Delhi', aqi: 303.99, timeStamp: Date.now() }] };
    const mockEvent = { data: JSON.stringify(mockData) };
    
    if (mockSocketWithMessage.onmessage) {
      mockSocketWithMessage.onmessage(mockEvent);
    }
    
    expect(setHistoryObject).toHaveBeenCalledWith(mockData);
  });

  it('should have correct layout structure and styling', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    const homeDiv = container.querySelector('.home.container.mx-auto.px-4.py-8');
    expect(homeDiv).toBeInTheDocument();
    
    const header = container.querySelector('header.text-center.mb-8');
    expect(header).toBeInTheDocument();
    
    const main = container.querySelector('main.body.space-y-8');
    expect(main).toBeInTheDocument();
  });

  it('should render header with correct styling', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    const mainHeading = screen.getByText('Live City wise AQI Chart');
    expect(mainHeading).toHaveClass('text-3xl', 'font-bold', 'text-gray-800', 'mb-2');
    
    const subHeading = screen.getByText('Air Quality Index');
    expect(subHeading).toHaveClass('text-gray-600');
  });

  it('should render content sections with correct styling', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    const contentSections = container.querySelectorAll('.bg-white.rounded-lg.shadow-md.p-6');
    expect(contentSections).toHaveLength(2); // Table and HistoryChart sections
  });

  it('should handle when WebSocket is null', () => {
    const { useSocket } = require('../../hooks');
    useSocket.mockReturnValue(null);
    
    const initialState = { historyObject: {} };
    
    expect(() => renderWithProvider(initialState)).not.toThrow();
    expect(screen.getByText('Live City wise AQI Chart')).toBeInTheDocument();
  });

  it('should render TailwindTest in its own section', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    const tailwindSection = container.querySelector('.mb-8');
    expect(tailwindSection).toBeInTheDocument();
    expect(tailwindSection).toContainElement(screen.getByTestId('tailwind-test'));
  });

  it('should render Table and HistoryChart in main section', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    const mainSection = container.querySelector('main.body.space-y-8');
    expect(mainSection).toBeInTheDocument();
    expect(mainSection).toContainElement(screen.getByTestId('table-component'));
    expect(mainSection).toContainElement(screen.getByTestId('history-chart-component'));
  });

  it('should have proper semantic HTML structure', () => {
    const initialState = { historyObject: {} };
    const { container } = renderWithProvider(initialState);
    
    expect(container.querySelector('header')).toBeInTheDocument();
    expect(container.querySelector('main')).toBeInTheDocument();
    expect(container.querySelector('h2')).toBeInTheDocument();
    expect(container.querySelector('p')).toBeInTheDocument();
  });
});