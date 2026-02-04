import { renderHook, act } from '@testing-library/react-hooks';
import { useSocket } from './useSocket';
import { MockWebSocket } from '../utils/testUtils';

// Mock WebSocket globally
const mockWebSocket = jest.fn();
mockWebSocket.prototype.close = jest.fn();
mockWebSocket.prototype.CONNECTING = 0;
mockWebSocket.prototype.OPEN = 1;
mockWebSocket.prototype.CLOSING = 2;
mockWebSocket.prototype.CLOSED = 3;

global.WebSocket = mockWebSocket as any;

describe('useSocket Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should create WebSocket connection on mount', () => {
    const { result } = renderHook(() => useSocket());
    
    expect(result.current).toBeDefined();
    expect(result.current).toBeInstanceOf(mockWebSocket);
    expect(mockWebSocket).toHaveBeenCalledWith('wss://city-ws.herokuapp.com');
  });

  it('should create WebSocket with correct URL', () => {
    renderHook(() => useSocket());
    
    // The WebSocket should be created with the correct URL
    expect(mockWebSocket).toHaveBeenCalledWith('wss://city-ws.herokuapp.com');
  });

  it('should cleanup WebSocket connection on unmount', () => {
    const { unmount } = renderHook(() => useSocket());
    
    // Get the WebSocket instance
    const closeSpy = jest.spyOn(mockWebSocket.prototype, 'close');
    
    unmount();
    
    expect(closeSpy).toHaveBeenCalled();
  });

  it('should maintain WebSocket reference across re-renders', () => {
    const { result, rerender } = renderHook(() => useSocket());
    
    const firstSocket = result.current;
    
    // Rerender
    rerender();
    
    // Should maintain the same WebSocket instance
    expect(result.current).toBe(firstSocket);
  });

  it('should only create WebSocket once', () => {
    renderHook(() => useSocket());
    
    expect(mockWebSocket).toHaveBeenCalledTimes(1);
  });

  it('should handle WebSocket connection lifecycle correctly', () => {
    const { result } = renderHook(() => useSocket());
    
    expect(result.current).toBeDefined();
    expect(result.current).toBeInstanceOf(mockWebSocket);
  });

  it('should not create new WebSocket on re-renders', () => {
    const { rerender } = renderHook(() => useSocket());
    
    const initialCallCount = mockWebSocket.mock.calls.length;
    
    // Trigger re-render
    rerender();
    
    // Should not create new WebSocket
    expect(mockWebSocket.mock.calls.length).toBe(initialCallCount);
  });
});