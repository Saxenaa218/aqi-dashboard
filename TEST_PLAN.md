# Test Plan for Citywise AQI Dashboard

## Project Overview
This React TypeScript application is a real-time Air Quality Index (AQI) dashboard for Indian metro cities. It uses WebSocket connections to receive live AQI data and displays it through a table and interactive chart using Highcharts.

## Test Objectives
- Ensure reliable real-time data display and updates
- Validate AQI color coding and categorization accuracy
- Verify chart functionality and data visualization
- Test Redux state management and data flow
- Ensure responsive UI components work correctly
- Validate WebSocket connection handling

## Test Scope

### In Scope
- Component rendering and functionality
- Redux state management
- Utility functions
- WebSocket data handling (mocked)
- UI interactions and data display
- TypeScript type safety

### Out of Scope
- External WebSocket server reliability
- Cross-browser compatibility testing
- Performance testing under high load
- Security testing
- Mobile responsive design (unless specifically required)

## Test Categories

### 1. Unit Tests

#### 1.1 Component Tests

**App Component**
- Test: App renders without crashing
- Test: Provider wraps Home component correctly
- Expected: No errors during render

**Home Component**
- Test: Header renders with correct title
- Test: Table and HistoryChart components are rendered
- Test: WebSocket connection is established via useSocket hook
- Expected: All child components render, WebSocket hook is called

**Table Component**
- Test: Renders table with correct headers
- Test: Displays latest AQI data for each city
- Test: Handles empty historyObject state
- Test: Updates when historyObject changes
- Expected: Table displays current data correctly

**TableRow Component**
- Test: Renders city name, AQI value, and timestamp
- Test: Applies correct AQI color class based on value
- Test: Formats timestamp correctly
- Expected: Row displays formatted data with proper styling

**HistoryChart Component**
- Test: Renders Highcharts component
- Test: Creates correct series data from historyObject
- Test: Updates chart when historyObject changes
- Test: Handles empty data state
- Expected: Chart displays historical AQI trends

#### 1.2 Hook Tests

**useSocket Hook**
- Test: Creates WebSocket connection on mount
- Test: Closes WebSocket connection on unmount
- Test: Returns WebSocket instance
- Expected: Proper connection lifecycle management

#### 1.3 Redux Tests

**Actions**
- Test: setHistoryObject creates correct action
- Expected: Action type and payload are correct

**Reducer**
- Test: Initial state is correct
- Test: SET_HISTORY_DATA updates historyObject
- Test: Unknown action returns current state
- Expected: State updates correctly for valid actions

**Store**
- Test: Store is configured correctly
- Test: Can dispatch actions and retrieve state
- Expected: Store functions properly

#### 1.4 Utility Function Tests

**getAQIColorClass Function**
- Test: Returns "green" for AQI 0-50
- Test: Returns "light-green" for AQI 51-100
- Test: Returns "yellow" for AQI 101-200
- Test: Returns "orange" for AQI 201-300
- Test: Returns "red" for AQI 301-400
- Test: Returns "dark-red" for AQI 401-500
- Test: Returns empty string for invalid values
- Expected: Correct color class for each AQI range

**getTimeForChart Function**
- Test: Formats timestamp correctly with hours:minutes:seconds
- Test: Handles AM/PM conversion
- Test: Pads minutes with zero when needed
- Expected: Proper time formatting

### 2. Integration Tests

**Data Flow Tests**
- Test: WebSocket message updates Redux store
- Test: Redux state changes trigger component re-renders
- Test: Table shows latest data when new AQI data arrives
- Test: Chart updates with historical data
- Expected: Complete data flow from WebSocket to UI

**Component Integration**
- Test: Home component properly integrates Table and Chart
- Test: Both components respond to same Redux state changes
- Expected: Components work together seamlessly

### 3. End-to-End Tests (Manual/Automated)

**User Workflow Tests**
- Test: User can view current AQI for all cities
- Test: User can see historical trends in chart
- Test: Real-time updates are reflected in both table and chart
- Test: AQI values are color-coded appropriately
- Expected: Complete user experience works as intended

## Test Data

### Mock WebSocket Messages
```json
{
  "Delhi": [
    {
      "city": "Delhi",
      "aqi": 303.99,
      "timeStamp": 1640995200000
    }
  ],
  "Mumbai": [
    {
      "city": "Mumbai",
      "aqi": 180.45,
      "timeStamp": 1640995200000
    }
  ]
}
```

### Test AQI Values
- Good: 25 (should be green)
- Moderate: 75 (should be light-green)
- Unhealthy for Sensitive: 150 (should be yellow)
- Unhealthy: 250 (should be orange)
- Very Unhealthy: 350 (should be red)
- Hazardous: 450 (should be dark-red)

## Test Environment Setup

### Prerequisites
- Node.js (version specified in package.json)
- npm or yarn package manager
- React Testing Library
- Jest (comes with create-react-app)

### Setup Steps
1. Install dependencies: `npm install`
2. Install additional testing dependencies if needed
3. Configure test environment variables
4. Set up mock WebSocket for testing

### Test Commands
- Run all tests: `npm test`
- Run tests with coverage: `npm test -- --coverage`
- Run tests in watch mode: `npm test -- --watch`

## Test Implementation Strategy

### Phase 1: Foundation Tests
1. Set up testing utilities and mocks
2. Create basic component render tests
3. Test utility functions

### Phase 2: Core Functionality
1. Test Redux implementation
2. Test WebSocket hook functionality
3. Test component interactions with Redux

### Phase 3: Integration & E2E
1. Test complete data flow
2. Test real-time update scenarios
3. Manual testing of user workflows

## Success Criteria

### Test Coverage Goals
- Minimum 80% code coverage
- 100% coverage for utility functions
- All critical user paths tested

### Quality Gates
- All unit tests pass
- No console errors during test runs
- TypeScript compilation successful
- Redux DevTools integration working

### Performance Criteria
- Chart renders within 2 seconds with mock data
- Table updates immediately on state change
- No memory leaks in WebSocket connections

## Risk Mitigation

### High-Risk Areas
- WebSocket connection reliability
- Chart performance with large datasets
- Memory management with continuous updates

### Mitigation Strategies
- Mock WebSocket for predictable testing
- Test with various data sizes
- Monitor for memory leaks in tests
- Implement proper cleanup in useEffect hooks

## Test Maintenance

### Regular Tasks
- Update tests when components change
- Review test coverage reports
- Update mock data to reflect real scenarios
- Verify tests remain fast and reliable

### Documentation Updates
- Keep test plan current with feature changes
- Document new test patterns and utilities
- Maintain clear test naming conventions

## Tools and Libraries

### Testing Stack
- **Jest**: Test runner and assertion library
- **React Testing Library**: Component testing utilities
- **@testing-library/user-event**: User interaction simulation
- **@testing-library/jest-dom**: Additional Jest matchers

### Mocking
- **jest.mock()**: For module mocking
- **Mock WebSocket**: For WebSocket testing
- **Mock Highcharts**: For chart testing without rendering

### Additional Utilities
- **Redux mock store**: For testing Redux interactions
- **Custom render**: With Redux Provider wrapper
- **Test utilities**: For common testing patterns

This comprehensive test plan ensures the AQI Dashboard application is thoroughly tested across all layers, from individual utility functions to complete user workflows, providing confidence in the application's reliability and functionality.
