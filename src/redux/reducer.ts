import { StateTypes, actionTypes, ThemeType } from "./types";
import { SET_HISTORY_DATA, SET_THEME } from "../utils";

const getInitialTheme = (): ThemeType => {
  const savedTheme = localStorage.getItem('theme');
  return (savedTheme === 'dark' || savedTheme === 'light') ? savedTheme : 'light';
};

const initialState: StateTypes = {
  historyObject: {},
  theme: getInitialTheme()
};

const rootReducer = (state: StateTypes = initialState, action: actionTypes) => {
  switch (action.type) {
    case SET_HISTORY_DATA:
      return { ...state, historyObject: action.payload };
    case SET_THEME:
      localStorage.setItem('theme', action.payload);
      return { ...state, theme: action.payload };
    default:
      return { ...state };
  }
};

export default rootReducer;
