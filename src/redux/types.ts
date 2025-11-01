export type ThemeType = 'light' | 'dark';

export interface StateTypes {
  historyObject: object;
  theme: ThemeType;
}

export interface actionTypes {
  type: string;
  payload: any;
}
