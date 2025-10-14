import React from 'react';
import { render } from '../test-utils/test-utils';
import App from '../App';
import Home from '../pages/Home/Home';
import Table from '../components/Table/Table';
import TableRow from '../components/Table/components/TableRow/TableRow';
import { mockSingleTableItem } from '../test-utils/mocks';

// Mock external dependencies for snapshot tests
jest.mock('../hooks/useSocket', () => ({
  useSocket: () => null,
}));

jest.mock('react-redux', () => ({
  ...jest.requireActual('react-redux'),
  useSelector: () => ({
    Delhi: [{ city: 'Delhi', aqi: 456.78, timeStamp: 1697030400000 }],
    Mumbai: [{ city: 'Mumbai', aqi: 234.56, timeStamp: 1697030400000 }],
  }),
}));

jest.mock('highcharts', () => ({
  __esModule: true,
  default: {},
}));

jest.mock('highcharts-react-official', () => ({
  __esModule: true,
  default: ({ options, ...props }: any) => (
    <div data-testid="highcharts-snapshot" {...props}>
      Snapshot Chart
    </div>
  ),
}));

describe('Snapshot Tests', () => {
  test('App component matches snapshot', () => {
    const { container } = render(<App />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('Home component matches snapshot', () => {
    const { container } = render(<Home />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('Table component matches snapshot', () => {
    const { container } = render(<Table />);
    expect(container.firstChild).toMatchSnapshot();
  });

  test('TableRow component matches snapshot', () => {
    const { container } = render(
      <table>
        <tbody>
          <TableRow itm={mockSingleTableItem} />
        </tbody>
      </table>
    );
    expect(container.firstChild).toMatchSnapshot();
  });
});
