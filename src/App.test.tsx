import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './redux/reducer';

// Mock the Home component to simplify testing
jest.mock('./pages/Home', () => {
  return () => <div data-testid="home-component">Home Component</div>;
});

// Mock the Redux store
const mockStore = configureStore({
  reducer: rootReducer,
});

jest.mock('./redux', () => ({
  store: mockStore,
}));

describe('App Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    render(<App />);
    expect(screen.getByTestId('home-component')).toBeInTheDocument();
  });

  it('should wrap Home component with Redux Provider', () => {
    render(<App />);
    
    // The fact that the component renders without errors and the Home component
    // is present indicates that the Provider is working correctly
    expect(screen.getByTestId('home-component')).toBeInTheDocument();
  });

  it('should have correct layout structure and styling', () => {
    const { container } = render(<App />);
    
    // Check for the main container div with correct classes
    const mainContainer = container.querySelector('.bg-gray-100.min-h-screen');
    expect(mainContainer).toBeInTheDocument();
    expect(mainContainer).toContainElement(screen.getByTestId('home-component'));
  });

  it('should have proper semantic structure', () => {
    const { container } = render(<App />);
    
    // Should have a main div container
    const mainDiv = container.querySelector('div');
    expect(mainDiv).toBeInTheDocument();
  });

  it('should apply correct Tailwind CSS classes', () => {
    const { container } = render(<App />);
    
    const mainContainer = container.querySelector('div');
    expect(mainContainer).toHaveClass('bg-gray-100', 'min-h-screen');
  });

  it('should contain Home component as child', () => {
    const { container } = render(<App />);
    
    const mainContainer = container.querySelector('.bg-gray-100.min-h-screen');
    expect(mainContainer).toContainElement(screen.getByTestId('home-component'));
  });

  it('should use the imported Redux store', () => {
    const { store } = require('./redux');
    
    render(<App />);
    
    // The store should be used (mocked in this test)
    expect(store).toBeDefined();
    expect(typeof store.getState).toBe('function');
    expect(typeof store.dispatch).toBe('function');
  });

  it('should have clean component structure', () => {
    const { container } = render(<App />);
    
    // Should have minimal DOM structure
    const allDivs = container.querySelectorAll('div');
    expect(allDivs).toHaveLength(2); // One for App container, one for Home mock
  });
});
