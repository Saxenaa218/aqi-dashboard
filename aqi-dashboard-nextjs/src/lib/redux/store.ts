import { createSlice, configureStore, PayloadAction } from '@reduxjs/toolkit';
import { HistoryObject } from './types';

interface AppState {
  historyObject: HistoryObject;
}

const initialState: AppState = {
  historyObject: {},
};

const aqiSlice = createSlice({
  name: 'aqi',
  initialState,
  reducers: {
    setHistoryObject: (state, action: PayloadAction<HistoryObject>) => {
      state.historyObject = action.payload;
    },
  },
});

export const { setHistoryObject } = aqiSlice.actions;

export const store = configureStore({
  reducer: {
    aqi: aqiSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
