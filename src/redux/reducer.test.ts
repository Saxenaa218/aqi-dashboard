import reducer, { initialState } from './reducer';
import { SET_HISTORY_DATA } from '../utils';

describe('Redux Reducer', () => {
  it('should return initial state', () => {
    expect(reducer(undefined, { type: 'UNKNOWN_ACTION' })).toEqual({
      historyObject: {}
    });
  });

  it('should handle SET_HISTORY_DATA action', () => {
    const mockHistoryObject = {
      Delhi: [
        {
          city: 'Delhi',
          aqi: 303.9955573644944,
          timeStamp: 1640995200000,
        },
      ],
      Mumbai: [
        {
          city: 'Mumbai',
          aqi: 180.4532880409185,
          timeStamp: 1640995200000,
        },
      ],
    };

    const action = {
      type: SET_HISTORY_DATA,
      payload: mockHistoryObject,
    };

    const expectedState = {
      historyObject: mockHistoryObject,
    };

    expect(reducer(initialState, action)).toEqual(expectedState);
  });

  it('should update historyObject while keeping other state intact', () => {
    const existingState = {
      historyObject: {
        Bengaluru: [
          {
            city: 'Bengaluru',
            aqi: 90.23942071701057,
            timeStamp: 1640995200000,
          },
        ],
      },
    };

    const newHistoryObject = {
      Delhi: [
        {
          city: 'Delhi',
          aqi: 303.9955573644944,
          timeStamp: 1640995200000,
        },
      ],
    };

    const action = {
      type: SET_HISTORY_DATA,
      payload: newHistoryObject,
    };

    const expectedState = {
      historyObject: newHistoryObject,
    };

    expect(reducer(existingState, action)).toEqual(expectedState);
  });

  it('should return current state for unknown action types', () => {
    const currentState = {
      historyObject: {
        Delhi: [
          {
            city: 'Delhi',
            aqi: 303.9955573644944,
            timeStamp: 1640995200000,
          },
        ],
      },
    };

    const unknownAction = {
      type: 'UNKNOWN_ACTION',
      payload: 'something',
    };

    expect(reducer(currentState, unknownAction)).toEqual(currentState);
  });

  it('should not mutate the original state', () => {
    const originalState = {
      historyObject: {
        Delhi: [
          {
            city: 'Delhi',
            aqi: 303.9955573644944,
            timeStamp: 1640995200000,
          },
        ],
      },
    };

    const action = {
      type: SET_HISTORY_DATA,
      payload: {},
    };

    const newState = reducer(originalState, action);

    // Ensure original state is not mutated
    expect(originalState).not.toBe(newState);
    expect(originalState.historyObject).toEqual({
      Delhi: [
        {
          city: 'Delhi',
          aqi: 303.9955573644944,
          timeStamp: 1640995200000,
        },
      ],
    });
  });
});