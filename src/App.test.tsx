import React from 'react';
import { render, screen } from './test-utils/test-utils';
import App from './App';

// Mock the useSocket hook to prevent WebSocket connections in tests
jest.mock('./hooks/useSocket', () => ({
  useSocket: () => null,
}));

describe('App Component', () => {
  test('renders the App component with Redux Provider', () => {
    render(<App />);
    
    // Check if the main heading is rendered
    expect(screen.getByText(/Live City wise AQI Chart/i)).toBeInTheDocument();
    
    // Check if the main components are rendered
    expect(screen.getByRole('table')).toBeInTheDocument();
  });

  test('renders table headers correctly', () => {
    render(<App />);
    
    expect(screen.getByText('City')).toBeInTheDocument();
    expect(screen.getByText('Current AQI')).toBeInTheDocument();
    expect(screen.getByText('Last Updated')).toBeInTheDocument();
  });

  test('renders with Redux Provider wrapper', () => {
    render(<App />);
    
    // The app should render without crashing when wrapped with Redux Provider
    expect(screen.getByText(/Live City wise AQI Chart/i)).toBeInTheDocument();
  });
});
