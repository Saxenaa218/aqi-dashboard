import { createStore } from 'redux';
import { store } from './store';
import rootReducer from './reducer';

describe('Redux Store', () => {
  test('store is created with rootReducer', () => {
    expect(store).toBeDefined();
    expect(typeof store.dispatch).toBe('function');
    expect(typeof store.getState).toBe('function');
    expect(typeof store.subscribe).toBe('function');
  });

  test('store has correct initial state', () => {
    const state = store.getState();
    expect(state).toEqual({ historyObject: {} });
  });

  test('store can dispatch actions', () => {
    const initialState = store.getState();
    
    // Dispatch a test action
    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: { testCity: [{ city: 'testCity', aqi: 100, timeStamp: Date.now() }] },
    });

    const newState = store.getState();
    expect(newState).not.toEqual(initialState);
    expect(newState.historyObject).toHaveProperty('testCity');
  });

  test('store subscribes to state changes', () => {
    let callCount = 0;
    const unsubscribe = store.subscribe(() => {
      callCount++;
    });

    // Dispatch an action to trigger subscription
    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: { newCity: [{ city: 'newCity', aqi: 200, timeStamp: Date.now() }] },
    });

    expect(callCount).toBe(1);

    // Clean up subscription
    unsubscribe();

    // Dispatch another action - should not increment callCount
    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: { anotherCity: [{ city: 'anotherCity', aqi: 300, timeStamp: Date.now() }] },
    });

    expect(callCount).toBe(1); // Should still be 1
  });

  test('store maintains state immutability', () => {
    const initialState = store.getState();
    
    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: { immutableTest: [{ city: 'immutableTest', aqi: 150, timeStamp: Date.now() }] },
    });

    const newState = store.getState();
    
    // States should be different objects
    expect(newState).not.toBe(initialState);
    expect(newState.historyObject).not.toBe(initialState.historyObject);
  });

  test('store handles unknown actions gracefully', () => {
    const initialState = store.getState();
    
    store.dispatch({
      type: 'UNKNOWN_ACTION',
      payload: 'test',
    });

    const newState = store.getState();
    expect(newState).toEqual(initialState);
  });

  test('store can be created with custom reducer', () => {
    const testStore = createStore(rootReducer);
    
    expect(testStore).toBeDefined();
    expect(testStore.getState()).toEqual({ historyObject: {} });
  });

  test('store handles multiple dispatches correctly', () => {
    const testData1 = { city1: [{ city: 'city1', aqi: 100, timeStamp: Date.now() }] };
    const testData2 = { city2: [{ city: 'city2', aqi: 200, timeStamp: Date.now() }] };

    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: testData1,
    });

    let state = store.getState();
    expect(state.historyObject).toEqual(testData1);

    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: testData2,
    });

    state = store.getState();
    expect(state.historyObject).toEqual(testData2);
    expect(state.historyObject).not.toHaveProperty('city1');
  });

  test('store state is serializable', () => {
    const testData = {
      testCity: [{ city: 'testCity', aqi: 100, timeStamp: Date.now() }],
    };

    store.dispatch({
      type: 'SET_HISTORY_DATA',
      payload: testData,
    });

    const state = store.getState();
    
    // Should be able to serialize and deserialize without errors
    const serialized = JSON.stringify(state);
    const deserialized = JSON.parse(serialized);
    
    expect(deserialized).toEqual(state);
  });
});
