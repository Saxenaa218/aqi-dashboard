import { renderHook, act } from '@testing-library/react';
import { useSocket } from './useSocket';
import { MockWebSocket } from '../test-utils/mocks';

// Mock WebSocket globally
(global as any).WebSocket = MockWebSocket;

describe('useSocket Hook', () => {
  test('creates WebSocket connection', () => {
    const { result } = renderHook(() => useSocket());
    
    expect(result.current).toBeInstanceOf(MockWebSocket);
  });

  test('connects to correct WebSocket URL', () => {
    const { result } = renderHook(() => useSocket());
    
    expect(result.current?.url).toBe('wss://city-ws.herokuapp.com');
  });

  test('closes WebSocket connection on unmount', () => {
    const { result, unmount } = renderHook(() => useSocket());
    
    const socket = result.current as MockWebSocket;
    const closeSpy = jest.spyOn(socket, 'close');
    
    unmount();
    
    expect(closeSpy).toHaveBeenCalled();
  });

  test('socket starts in CONNECTING state', () => {
    const { result } = renderHook(() => useSocket());
    
    expect(result.current?.readyState).toBe(WebSocket.CONNECTING);
  });

  test('socket transitions to OPEN state', async () => {
    const { result, waitForNextUpdate } = renderHook(() => useSocket());
    
    // Wait for the mock socket to transition to OPEN state
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 20));
    });
    
    expect(result.current?.readyState).toBe(WebSocket.OPEN);
  });

  test('creates new socket instance on each hook call', () => {
    const { result: result1 } = renderHook(() => useSocket());
    const { result: result2 } = renderHook(() => useSocket());
    
    expect(result1.current).not.toBe(result2.current);
  });

  test('handles socket message event', async () => {
    const { result } = renderHook(() => useSocket());
    
    const socket = result.current as MockWebSocket;
    const mockHandler = jest.fn();
    
    act(() => {
      socket.onmessage = mockHandler;
    });

    // Wait for socket to be open
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 20));
    });

    // Simulate message
    act(() => {
      socket.simulateMessage({ test: 'data' });
    });

    expect(mockHandler).toHaveBeenCalled();
    const callArgs = mockHandler.mock.calls[0][0];
    expect(JSON.parse(callArgs.data)).toEqual({ test: 'data' });
  });

  test('handles socket open event', async () => {
    const { result } = renderHook(() => useSocket());
    
    const socket = result.current as MockWebSocket;
    const mockOpenHandler = jest.fn();
    
    act(() => {
      socket.onopen = mockOpenHandler;
    });

    // Wait for socket to open
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 20));
    });

    expect(mockOpenHandler).toHaveBeenCalled();
  });

  test('handles socket close event', () => {
    const { result } = renderHook(() => useSocket());
    
    const socket = result.current as MockWebSocket;
    const mockCloseHandler = jest.fn();
    
    act(() => {
      socket.onclose = mockCloseHandler;
    });

    act(() => {
      socket.close();
    });

    expect(mockCloseHandler).toHaveBeenCalled();
    expect(socket.readyState).toBe(WebSocket.CLOSED);
  });
});
