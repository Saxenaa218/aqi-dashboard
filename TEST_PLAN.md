# Test Plan for AQI Dashboard

## Table of Contents
1. [Overview](#overview)
2. [Application Architecture Analysis](#application-architecture-analysis)
3. [Test Strategy](#test-strategy)
4. [Test Types and Coverage](#test-types-and-coverage)
5. [Test Scenarios](#test-scenarios)
6. [Test Implementation Plan](#test-implementation-plan)
7. [Testing Tools and Framework](#testing-tools-and-framework)
8. [Performance and Accessibility Testing](#performance-and-accessibility-testing)
9. [Test Data and Mock Strategy](#test-data-and-mock-strategy)
10. [Risk Assessment](#risk-assessment)
11. [Test Schedule and Milestones](#test-schedule-and-milestones)

---

## Overview

### Application Summary
The AQI Dashboard is a React-TypeScript application that displays real-time air quality index data for Indian metro cities. It features:
- Real-time WebSocket data updates from `wss://city-ws.herokuapp.com`
- Interactive data table showing current AQI values
- Historical chart visualization using Highcharts
- Redux state management
- Responsive design with SCSS styling

### Test Objectives
- Ensure application reliability and data accuracy
- Validate real-time WebSocket functionality
- Test chart rendering and data visualization
- Verify Redux state management
- Ensure responsive design and accessibility
- Validate performance under data load

---

## Application Architecture Analysis

### Key Components
1. **App.tsx** - Root component with Redux Provider
2. **Home.tsx** - Main page component with WebSocket integration
3. **Table.tsx** - Data table displaying current AQI values
4. **TableRow.tsx** - Individual table row component
5. **HistoryChart.tsx** - Highcharts visualization component
6. **useSocket.ts** - Custom hook for WebSocket management

### State Management
- **Redux Store** with history object state
- **Actions**: `setHistoryObject`
- **Types**: StateTypes, actionTypes, TableItemTypes

### External Dependencies
- **WebSocket**: Real-time data connection
- **Highcharts**: Chart rendering library
- **React-Redux**: State management

---

## Test Strategy

### Testing Pyramid Approach
1. **Unit Tests (70%)** - Individual components and utilities
2. **Integration Tests (20%)** - Component interactions and data flow
3. **End-to-End Tests (10%)** - Full application workflows

### Test Environment Strategy
- **Development**: Local testing with mocked WebSocket
- **Staging**: Integration testing with test WebSocket server
- **Production**: Smoke tests and monitoring

---

## Test Types and Coverage

### 1. Unit Tests

#### Components
- **App Component**
  - Renders without crashing
  - Redux Provider is properly configured
  - Home component is rendered

- **Home Component**
  - Component renders correctly
  - WebSocket connection is established
  - Message handler updates Redux state
  - Header text is displayed correctly

- **Table Component**
  - Renders table headers correctly
  - Displays data from Redux state
  - Handles empty state
  - Renders TableRow components for each city

- **TableRow Component**
  - Renders city data correctly
  - Applies correct AQI color classes
  - Formats timestamp properly
  - Handles missing data gracefully

- **HistoryChart Component**
  - Renders Highcharts component
  - Creates series data from Redux state
  - Updates when state changes
  - Handles empty data state
  - Configures chart options correctly

#### Utilities
- **getAQIColorClass function**
  - Returns correct color class for each AQI range:
    - 0-50: green
    - 51-100: light-green
    - 101-200: yellow
    - 201-300: orange
    - 301-400: red
    - 401-500: dark-red
    - >500: empty string
  - Handles edge cases and invalid inputs

- **getTimeForChart function**
  - Formats timestamp correctly
  - Handles AM/PM conversion
  - Pads minutes with leading zeros
  - Handles invalid timestamps

#### Hooks
- **useSocket Hook**
  - Creates WebSocket connection
  - Returns WebSocket instance
  - Cleans up connection on unmount
  - Handles connection errors

#### Redux
- **Actions**
  - `setHistoryObject` creates correct action
  - Action payload is properly structured

- **Reducer**
  - Updates state correctly with new history object
  - Maintains immutability
  - Handles undefined actions

- **Store**
  - Store is configured correctly
  - Initial state is set properly

### 2. Integration Tests

#### Data Flow Tests
- **WebSocket to Redux Integration**
  - WebSocket messages update Redux state
  - State changes trigger component re-renders
  - Data flows correctly from socket to table
  - Chart updates with new data

- **Component Communication**
  - Table and Chart components sync with same data
  - State changes affect both components consistently
  - Redux selectors return correct data

#### API Integration
- **WebSocket Connection**
  - Connection establishes successfully
  - Handles connection failures gracefully
  - Reconnection logic works properly
  - Message parsing works correctly

### 3. End-to-End Tests

#### User Workflows
- **Dashboard Loading**
  - Application loads without errors
  - Initial state displays correctly
  - Loading states are handled properly

- **Real-time Data Updates**
  - New WebSocket messages update the table
  - Chart reflects new data points
  - Historical data is maintained (max 10 entries)
  - Timestamps are current and accurate

- **Data Visualization**
  - Chart renders with correct data
  - Interactive features work (hover, tooltips)
  - Legend displays all cities
  - Chart updates smoothly with new data

### 4. Performance Tests

#### Load Testing
- **Data Volume**
  - Handle maximum queue size (10 entries per city)
  - Performance with multiple cities
  - Memory usage optimization

- **Rendering Performance**
  - Chart rendering with large datasets
  - Table rendering performance
  - Re-render optimization

#### Network Performance
- **WebSocket Performance**
  - Connection latency
  - Data transmission speed
  - Reconnection handling

### 5. Accessibility Tests

#### WCAG Compliance
- **Keyboard Navigation**
  - Table is keyboard accessible
  - Chart has proper focus management

- **Screen Reader Support**
  - Proper ARIA labels
  - Table headers are accessible
  - Chart has alternative text descriptions

- **Color Accessibility**
  - AQI color codes meet contrast requirements
  - Color-blind friendly palette

---

## Test Scenarios

### Functional Test Scenarios

#### TC001: Application Initialization
- **Precondition**: Application is deployed
- **Steps**:
  1. Navigate to application URL
  2. Verify page loads without errors
  3. Check WebSocket connection is established
  4. Verify initial UI elements are displayed
- **Expected**: Application loads successfully with proper layout

#### TC002: WebSocket Data Reception
- **Precondition**: Application is loaded
- **Steps**:
  1. Monitor WebSocket connection
  2. Verify data messages are received
  3. Check Redux state updates
  4. Verify UI reflects new data
- **Expected**: Real-time data updates are displayed correctly

#### TC003: Table Data Display
- **Precondition**: WebSocket data is received
- **Steps**:
  1. Verify table shows city names
  2. Check AQI values are displayed
  3. Verify timestamps are formatted correctly
  4. Check AQI color coding is applied
- **Expected**: Table displays accurate, formatted data

#### TC004: Chart Visualization
- **Precondition**: Historical data is available
- **Steps**:
  1. Verify chart renders without errors
  2. Check data series for each city
  3. Verify chart updates with new data
  4. Test chart interactivity (hover, tooltips)
- **Expected**: Chart displays accurate historical trends

#### TC005: Data History Management
- **Precondition**: Application receives continuous data
- **Steps**:
  1. Monitor data accumulation
  2. Verify queue maintains max 10 entries
  3. Check oldest data is removed
  4. Verify FIFO behavior
- **Expected**: Data history is managed correctly

#### TC006: Error Handling
- **Precondition**: Application is running
- **Steps**:
  1. Simulate WebSocket disconnection
  2. Send malformed data
  3. Test network interruptions
  4. Verify error recovery
- **Expected**: Application handles errors gracefully

### Edge Cases

#### EC001: Empty Data State
- **Scenario**: Application starts with no data
- **Expected**: Proper empty state display

#### EC002: Single City Data
- **Scenario**: Only one city sends data
- **Expected**: Table and chart work with single data point

#### EC003: Extreme AQI Values
- **Scenario**: AQI values outside normal ranges
- **Expected**: Proper handling and color coding

#### EC004: Timestamp Edge Cases
- **Scenario**: Invalid or edge case timestamps
- **Expected**: Graceful handling and fallback formatting

---

## Test Implementation Plan

### Phase 1: Unit Test Setup (Week 1)
- Set up Jest and React Testing Library
- Configure test utilities and mocks
- Implement utility function tests
- Create component unit tests

### Phase 2: Integration Tests (Week 2)
- Mock WebSocket for controlled testing
- Test Redux integration
- Verify component data flow
- Test error scenarios

### Phase 3: E2E Tests (Week 3)
- Set up Cypress or Playwright
- Create user workflow tests
- Test real WebSocket integration
- Performance testing setup

### Phase 4: Accessibility & Performance (Week 4)
- Accessibility audit with axe-core
- Performance testing with Lighthouse
- Cross-browser testing
- Mobile responsiveness testing

---

## Testing Tools and Framework

### Primary Testing Stack
- **Unit Testing**: Jest + React Testing Library
- **E2E Testing**: Cypress or Playwright
- **Accessibility**: axe-core, WAVE
- **Performance**: Lighthouse, WebPageTest
- **Visual Testing**: Storybook + Chromatic

### Mock Strategy
- **WebSocket**: Mock WebSocket for controlled data scenarios
- **Highcharts**: Mock chart rendering for unit tests
- **Redux**: Use test store for component isolation

### Test Data
- **Sample AQI Data**: Realistic city data with various AQI ranges
- **Edge Cases**: Extreme values, empty data, malformed data
- **Time Series**: Multiple data points for historical testing

---

## Performance and Accessibility Testing

### Performance Metrics
- **Load Time**: < 3 seconds initial load
- **FCP**: < 1.5 seconds First Contentful Paint
- **LCP**: < 2.5 seconds Largest Contentful Paint
- **Memory Usage**: < 50MB for normal operation
- **Bundle Size**: < 500KB gzipped

### Accessibility Requirements
- **WCAG 2.1 AA Compliance**
- **Keyboard Navigation Support**
- **Screen Reader Compatibility**
- **Color Contrast Ratio**: 4.5:1 minimum
- **Focus Management**

---

## Test Data and Mock Strategy

### Mock Data Structure
```json
{
  "Delhi": [
    {
      "city": "Delhi",
      "aqi": 303.99,
      "timeStamp": 1697290387000
    }
  ],
  "Mumbai": [
    {
      "city": "Mumbai",
      "aqi": 180.45,
      "timeStamp": 1697290387000
    }
  ],
  "Bengaluru": [
    {
      "city": "Bengaluru",
      "aqi": 90.24,
      "timeStamp": 1697290387000
    }
  ]
}
```

### Test Scenarios Data
- **Normal Operation**: AQI values 0-500 for major cities
- **Edge Cases**: Extreme values, missing fields, malformed timestamps
- **Stress Testing**: Rapid data updates, large datasets
- **Error Scenarios**: Network failures, invalid JSON

---

## Risk Assessment

### High Risk Areas
1. **WebSocket Reliability**: External dependency on Heroku WebSocket
2. **Real-time Data**: Timing-dependent functionality
3. **Chart Rendering**: Complex Highcharts integration
4. **State Management**: Redux state consistency

### Mitigation Strategies
1. **Comprehensive Mocking**: Isolate external dependencies
2. **Error Boundary Implementation**: Graceful error handling
3. **Retry Logic**: WebSocket reconnection mechanisms
4. **Fallback States**: Handle data unavailability

### Critical Test Areas
1. **Data Accuracy**: Ensure AQI values display correctly
2. **Real-time Updates**: Verify live data functionality
3. **Performance**: Handle continuous data streams
4. **Cross-browser Compatibility**: Support major browsers

---

## Test Schedule and Milestones

### Week 1: Foundation
- [ ] Set up testing infrastructure
- [ ] Implement utility function tests
- [ ] Create basic component tests
- [ ] Mock WebSocket functionality

### Week 2: Integration
- [ ] Redux integration tests
- [ ] Component interaction tests
- [ ] Data flow validation
- [ ] Error handling tests

### Week 3: End-to-End
- [ ] User workflow tests
- [ ] Real WebSocket integration
- [ ] Cross-browser testing
- [ ] Mobile testing

### Week 4: Quality Assurance
- [ ] Performance optimization
- [ ] Accessibility compliance
- [ ] Security review
- [ ] Documentation completion

### Success Criteria
- [ ] 90%+ unit test coverage
- [ ] All integration tests passing
- [ ] E2E test coverage for critical paths
- [ ] Performance benchmarks met
- [ ] Accessibility compliance achieved
- [ ] Zero critical bugs in production scenarios

---

## Test Execution Guidelines

### Pre-test Checklist
- [ ] Test environment is set up correctly
- [ ] Mock data is prepared
- [ ] All dependencies are installed
- [ ] Test database/state is clean

### Test Execution Process
1. **Run Unit Tests**: `npm test`
2. **Run Integration Tests**: `npm run test:integration`
3. **Run E2E Tests**: `npm run test:e2e`
4. **Generate Coverage Report**: `npm run test:coverage`
5. **Run Accessibility Tests**: `npm run test:a11y`

### Reporting
- **Test Results**: Detailed pass/fail reports
- **Coverage Reports**: Code coverage metrics
- **Performance Reports**: Lighthouse scores
- **Accessibility Reports**: WCAG compliance status

---

This test plan provides comprehensive coverage for the AQI Dashboard application, ensuring reliability, performance, and user experience quality. The plan should be reviewed and updated as the application evolves.
