import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducer';
import { StateTypes } from './types';

describe('Redux Store', () => {
  it('should create store with correct configuration', () => {
    const store = configureStore({
      reducer: rootReducer,
    });

    expect(store).toBeDefined();
    expect(store.getState()).toEqual({
      historyObject: {},
    });
  });

  it('should dispatch actions and update state', () => {
    const store = configureStore({
      reducer: rootReducer,
    });

    const mockHistoryObject = {
      Delhi: [
        {
          city: 'Delhi',
          aqi: 303.9955573644944,
          timeStamp: 1640995200000,
        },
      ],
    };

    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: mockHistoryObject,
    });

    expect(store.getState()).toEqual({
      historyObject: mockHistoryObject,
    });
  });

  it('should allow subscribing to state changes', () => {
    const store = configureStore({
      reducer: rootReducer,
    });

    const listener = jest.fn();
    store.subscribe(listener);

    const mockHistoryObject = {
      Mumbai: [
        {
          city: 'Mumbai',
          aqi: 180.4532880409185,
          timeStamp: 1640995200000,
        },
      ],
    };

    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: mockHistoryObject,
    });

    expect(listener).toHaveBeenCalled();
  });

  it('should have correct state type', () => {
    const store = configureStore({
      reducer: rootReducer,
    });

    const state: StateTypes = store.getState();
    expect(state).toHaveProperty('historyObject');
    expect(typeof state.historyObject).toBe('object');
  });
});