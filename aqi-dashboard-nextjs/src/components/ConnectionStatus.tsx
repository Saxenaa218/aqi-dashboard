'use client';

import React from 'react';

interface ConnectionStatusProps {
  isConnected: boolean;
}

const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ isConnected }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
          <span className="text-sm font-medium text-gray-700">
            {isConnected ? 'Connected to live data' : 'Disconnected from live data'}
          </span>
        </div>
        <div className="text-xs text-gray-500">
          {isConnected ? 'Real-time updates active' : 'Attempting to reconnect...'}
        </div>
      </div>
    </div>
  );
};

export default ConnectionStatus;
