'use client';

import { useState, useEffect } from 'react';

export const useSocket = () => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const newSocket = new WebSocket("wss://city-ws.herokuapp.com");
    
    newSocket.onopen = () => {
      setIsConnected(true);
    };
    
    newSocket.onclose = () => {
      setIsConnected(false);
    };
    
    newSocket.onerror = (error) => {
      console.error('WebSocket error:', error);
      setIsConnected(false);
    };
    
    setSocket(newSocket);
    
    return () => {
      newSocket.close();
    };
  }, []);

  return { socket, isConnected };
};
