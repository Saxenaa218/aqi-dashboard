import { TableItemTypes } from '../components/Table/types';

export const mockAQIData: TableItemTypes[] = [
  { city: 'Delhi', aqi: 456.78, timeStamp: 1697030400000 },
  { city: 'Mumbai', aqi: 234.56, timeStamp: 1697030400000 },
  { city: 'Bangalore', aqi: 123.45, timeStamp: 1697030400000 },
  { city: 'Chennai', aqi: 89.12, timeStamp: 1697030400000 },
  { city: 'Kolkata', aqi: 345.67, timeStamp: 1697030400000 },
];

export const mockHistoryObject = {
  Delhi: [
    { city: 'Delhi', aqi: 456.78, timeStamp: 1697030400000 },
    { city: 'Delhi', aqi: 450.12, timeStamp: 1697030460000 },
  ],
  Mumbai: [
    { city: 'Mumbai', aqi: 234.56, timeStamp: 1697030400000 },
    { city: 'Mumbai', aqi: 240.89, timeStamp: 1697030460000 },
  ],
  Bangalore: [
    { city: 'Bangalore', aqi: 123.45, timeStamp: 1697030400000 },
    { city: 'Bangalore', aqi: 120.78, timeStamp: 1697030460000 },
  ],
};

export const mockSingleTableItem: TableItemTypes = {
  city: 'Delhi',
  aqi: 456.78,
  timeStamp: 1697030400000,
};

// Mock WebSocket class for testing
export class MockWebSocket {
  url: string;
  onmessage: ((event: MessageEvent) => void) | null = null;
  onopen: ((event: Event) => void) | null = null;
  onclose: ((event: CloseEvent) => void) | null = null;
  onerror: ((event: Event) => void) | null = null;
  readyState: number = WebSocket.CONNECTING;

  constructor(url: string) {
    this.url = url;
    // Simulate connection opening after a short delay
    setTimeout(() => {
      this.readyState = WebSocket.OPEN;
      if (this.onopen) {
        this.onopen(new Event('open'));
      }
    }, 10);
  }

  send(data: string) {
    // Mock sending data
  }

  close() {
    this.readyState = WebSocket.CLOSED;
    if (this.onclose) {
      this.onclose(new CloseEvent('close'));
    }
  }

  // Helper method to simulate receiving a message
  simulateMessage(data: any) {
    if (this.onmessage && this.readyState === WebSocket.OPEN) {
      const event = new MessageEvent('message', { data: JSON.stringify(data) });
      this.onmessage(event);
    }
  }
}

// Mock Redux store for testing
export const mockStore = {
  getState: () => ({
    historyObject: mockHistoryObject,
  }),
  dispatch: jest.fn(),
  subscribe: jest.fn(),
};

export const createMockState = (historyObject = mockHistoryObject) => ({
  historyObject,
});
