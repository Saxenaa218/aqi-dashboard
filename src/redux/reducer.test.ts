import reducer from './reducer';
import { SET_HISTORY_DATA } from '../utils';
import { StateTypes, actionTypes } from './types';
import { mockHistoryObject } from '../test-utils/mocks';

describe('Redux Reducer', () => {
  test('returns initial state when state is undefined', () => {
    const action: actionTypes = { type: 'UNKNOWN_ACTION', payload: null };
    const result = reducer(undefined, action);
    
    expect(result).toEqual({ historyObject: {} });
  });

  test('returns current state for unknown action types', () => {
    const initialState: StateTypes = { historyObject: mockHistoryObject };
    const action: actionTypes = { type: 'UNKNOWN_ACTION', payload: null };
    const result = reducer(initialState, action);
    
    expect(result).toEqual(initialState);
  });

  test('handles SET_HISTORY_DATA action correctly', () => {
    const initialState: StateTypes = { historyObject: {} };
    const newHistoryData = mockHistoryObject;
    const action: actionTypes = {
      type: SET_HISTORY_DATA,
      payload: newHistoryData,
    };
    
    const result = reducer(initialState, action);
    
    expect(result.historyObject).toEqual(newHistoryData);
  });

  test('replaces history object completely with SET_HISTORY_DATA', () => {
    const initialState: StateTypes = {
      historyObject: {
        OldCity: [{ city: 'OldCity', aqi: 100, timeStamp: Date.now() }],
      },
    };
    
    const newHistoryData = mockHistoryObject;
    const action: actionTypes = {
      type: SET_HISTORY_DATA,
      payload: newHistoryData,
    };
    
    const result = reducer(initialState, action);
    
    expect(result.historyObject).toEqual(newHistoryData);
    expect(result.historyObject).not.toHaveProperty('OldCity');
    expect(result.historyObject).toHaveProperty('Delhi');
    expect(result.historyObject).toHaveProperty('Mumbai');
    expect(result.historyObject).toHaveProperty('Bangalore');
  });

  test('maintains immutability - does not mutate original state', () => {
    const initialState: StateTypes = { historyObject: {} };
    const newHistoryData = mockHistoryObject;
    const action: actionTypes = {
      type: SET_HISTORY_DATA,
      payload: newHistoryData,
    };
    
    const result = reducer(initialState, action);
    
    // Result should be a new object
    expect(result).not.toBe(initialState);
    
    // Original state should remain unchanged
    expect(initialState.historyObject).toEqual({});
  });

  test('preserves other state properties (if any were added in future)', () => {
    const initialState: any = {
      historyObject: {},
      someOtherProperty: 'test',
    };
    
    const action: actionTypes = {
      type: SET_HISTORY_DATA,
      payload: mockHistoryObject,
    };
    
    const result = reducer(initialState, action);
    
    expect(result.historyObject).toEqual(mockHistoryObject);
    expect(result.someOtherProperty).toBe('test');
  });

  test('handles empty payload for SET_HISTORY_DATA', () => {
    const initialState: StateTypes = { historyObject: mockHistoryObject };
    const action: actionTypes = {
      type: SET_HISTORY_DATA,
      payload: {},
    };
    
    const result = reducer(initialState, action);
    
    expect(result.historyObject).toEqual({});
  });

  test('handles null payload for SET_HISTORY_DATA', () => {
    const initialState: StateTypes = { historyObject: mockHistoryObject };
    const action: actionTypes = {
      type: SET_HISTORY_DATA,
      payload: null,
    };
    
    const result = reducer(initialState, action);
    
    expect(result.historyObject).toBeNull();
  });

  test('creates new state object with spread operator', () => {
    const initialState: StateTypes = { historyObject: {} };
    const action: actionTypes = {
      type: SET_HISTORY_DATA,
      payload: mockHistoryObject,
    };
    
    const result = reducer(initialState, action);
    
    // Check that spread operator worked correctly
    expect(result).toHaveProperty('historyObject');
    expect(result.historyObject).toBe(mockHistoryObject); // Payload should be assigned directly
  });
});
