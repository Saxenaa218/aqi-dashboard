import { setHistoryObject } from './actions';
import { store } from './store';
import { mockAQIData } from '../test-utils/mocks';

// Mock the store
jest.mock('./store', () => ({
  store: {
    getState: jest.fn(),
    dispatch: jest.fn(),
  },
}));

describe('Redux Actions', () => {
  const mockStore = store as jest.Mocked<typeof store>;
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('setHistoryObject dispatches correct action with new data', () => {
    const mockState = { historyObject: {} };
    mockStore.getState.mockReturnValue(mockState);

    setHistoryObject(mockAQIData);

    expect(mockStore.dispatch).toHaveBeenCalled();
    const dispatchCall = mockStore.dispatch.mock.calls[0][0];
    expect(dispatchCall.type).toBe('SET_HISTORY_DATA');
    expect(dispatchCall.payload).toBeDefined();
  });

  test('setHistoryObject creates new entries for cities', () => {
    const mockState = { historyObject: {} };
    mockStore.getState.mockReturnValue(mockState);

    setHistoryObject(mockAQIData);

    const dispatchCall = mockStore.dispatch.mock.calls[0][0];
    const payload = dispatchCall.payload;

    // Check if cities are added to the payload
    expect(payload.Delhi).toBeDefined();
    expect(payload.Mumbai).toBeDefined();
    expect(payload.Bangalore).toBeDefined();
    expect(payload.Chennai).toBeDefined();
    expect(payload.Kolkata).toBeDefined();

    // Check if each city has the correct data structure
    expect(payload.Delhi[0]).toEqual(
      expect.objectContaining({
        city: 'Delhi',
        aqi: 456.78,
        timeStamp: expect.any(Number),
      })
    );
  });

  test('setHistoryObject adds timestamp to data', () => {
    const mockState = { historyObject: {} };
    mockStore.getState.mockReturnValue(mockState);
    const beforeTime = Date.now();

    setHistoryObject(mockAQIData);

    const dispatchCall = mockStore.dispatch.mock.calls[0][0];
    const payload = dispatchCall.payload;
    const afterTime = Date.now();

    // Check if timestamp is added and is recent
    expect(payload.Delhi[0].timeStamp).toBeGreaterThanOrEqual(beforeTime);
    expect(payload.Delhi[0].timeStamp).toBeLessThanOrEqual(afterTime);
  });

  test('setHistoryObject maintains queue limit of 10', () => {
    const existingData = Array.from({ length: 10 }, (_, i) => ({
      city: 'Delhi',
      aqi: 100 + i,
      timeStamp: Date.now() - (10 - i) * 1000,
    }));
    
    const mockState = {
      historyObject: {
        Delhi: existingData,
      },
    };
    mockStore.getState.mockReturnValue(mockState);

    const newData = [{ city: 'Delhi', aqi: 200, timeStamp: Date.now() }];
    setHistoryObject(newData);

    const dispatchCall = mockStore.dispatch.mock.calls[0][0];
    const payload = dispatchCall.payload;

    // Should still have only 10 items (oldest removed, newest added)
    expect(payload.Delhi).toHaveLength(10);
    expect(payload.Delhi[0].aqi).toBe(101); // Second item becomes first
    expect(payload.Delhi[9].aqi).toBe(200); // New item is last
  });

  test('setHistoryObject appends to existing data when under limit', () => {
    const existingData = [
      { city: 'Delhi', aqi: 100, timeStamp: Date.now() - 1000 },
    ];
    
    const mockState = {
      historyObject: {
        Delhi: existingData,
      },
    };
    mockStore.getState.mockReturnValue(mockState);

    const newData = [{ city: 'Delhi', aqi: 200, timeStamp: Date.now() }];
    setHistoryObject(newData);

    const dispatchCall = mockStore.dispatch.mock.calls[0][0];
    const payload = dispatchCall.payload;

    // Should have 2 items now
    expect(payload.Delhi).toHaveLength(2);
    expect(payload.Delhi[0].aqi).toBe(100);
    expect(payload.Delhi[1].aqi).toBe(200);
  });

  test('setHistoryObject handles multiple cities in single call', () => {
    const mockState = { historyObject: {} };
    mockStore.getState.mockReturnValue(mockState);

    const multiCityData = [
      { city: 'Delhi', aqi: 300, timeStamp: Date.now() },
      { city: 'Mumbai', aqi: 150, timeStamp: Date.now() },
    ];

    setHistoryObject(multiCityData);

    const dispatchCall = mockStore.dispatch.mock.calls[0][0];
    const payload = dispatchCall.payload;

    expect(payload.Delhi).toBeDefined();
    expect(payload.Mumbai).toBeDefined();
    expect(payload.Delhi[0].aqi).toBe(300);
    expect(payload.Mumbai[0].aqi).toBe(150);
  });

  test('setHistoryObject preserves existing cities when adding new ones', () => {
    const mockState = {
      historyObject: {
        Delhi: [{ city: 'Delhi', aqi: 100, timeStamp: Date.now() - 1000 }],
      },
    };
    mockStore.getState.mockReturnValue(mockState);

    const newData = [{ city: 'Mumbai', aqi: 200, timeStamp: Date.now() }];
    setHistoryObject(newData);

    const dispatchCall = mockStore.dispatch.mock.calls[0][0];
    const payload = dispatchCall.payload;

    // Both cities should exist
    expect(payload.Delhi).toBeDefined();
    expect(payload.Mumbai).toBeDefined();
    expect(payload.Delhi[0].aqi).toBe(100);
    expect(payload.Mumbai[0].aqi).toBe(200);
  });
});
