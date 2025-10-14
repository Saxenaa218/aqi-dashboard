import React from 'react';
import { render, screen } from '../test-utils/test-utils';
import Home from './Home';

// Mock the useSocket hook
jest.mock('../../hooks/useSocket', () => ({
  useSocket: () => null,
}));

// Mock the setHistoryObject action
jest.mock('../../redux/actions', () => ({
  setHistoryObject: jest.fn(),
}));

describe('Home Component', () => {
  test('renders the main heading', () => {
    render(<Home />);
    
    expect(screen.getByText(/Live City wise AQI Chart \(Air Quality Index\)/i)).toBeInTheDocument();
  });

  test('renders Table and HistoryChart components', () => {
    render(<Home />);
    
    // Check if table is rendered
    expect(screen.getByRole('table')).toBeInTheDocument();
    
    // Check if the chart container is rendered (Highcharts creates a div)
    const chartContainer = document.querySelector('.history-chart');
    expect(chartContainer).toBeInTheDocument();
  });

  test('has correct HTML structure', () => {
    render(<Home />);
    
    const homeDiv = document.querySelector('.home');
    expect(homeDiv).toBeInTheDocument();
    
    const header = document.querySelector('header');
    expect(header).toBeInTheDocument();
    
    const main = document.querySelector('main.body');
    expect(main).toBeInTheDocument();
  });

  test('renders without WebSocket connection', () => {
    // This test ensures the component doesn't crash when socket is null
    render(<Home />);
    
    expect(screen.getByText(/Live City wise AQI Chart/i)).toBeInTheDocument();
  });
});
