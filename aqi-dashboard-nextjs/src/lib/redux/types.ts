export interface AQIData {
  city: string;
  aqi: number;
  timeStamp: number;
}

export interface HistoryObject {
  [city: string]: AQIData[];
}

export interface StateTypes {
  historyObject: HistoryObject;
}

export interface ActionTypes {
  type: string;
  payload: unknown;
}
