import React, { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import { reducer } from '../redux/reducer';
import { createMockState } from './mocks';

// Custom render function that includes Redux Provider
const customRender = (
  ui: ReactElement,
  {
    initialState = createMockState(),
    store = createStore(reducer, initialState),
    ...renderOptions
  }: {
    initialState?: any;
    store?: any;
  } & Omit<RenderOptions, 'wrapper'> = {}
) => {
  const Wrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return <Provider store={store}>{children}</Provider>;
  };

  return render(ui, { wrapper: Wrapper, ...renderOptions });
};

// Re-export everything
export * from '@testing-library/react';

// Override render method
export { customRender as render };
