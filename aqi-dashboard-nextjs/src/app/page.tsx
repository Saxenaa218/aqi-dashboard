'use client';

import { useEffect } from 'react';
import { useSocket } from '@/hooks/useSocket';
import { useAppDispatch } from '@/lib/redux/hooks';
import { setHistoryObject } from '@/lib/redux/store';
import AQITable from '@/components/AQITable';
import AQIChart from '@/components/AQIChart';
import ConnectionStatus from '@/components/ConnectionStatus';
import StatsCard from '@/components/StatsCard';

export default function Home() {
  const { socket, isConnected } = useSocket();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (socket) {
      socket.onmessage = (event: MessageEvent) => {
        try {
          const data = JSON.parse(event.data);
          dispatch(setHistoryObject(data));
        } catch (error) {
          console.error('Error parsing WebSocket data:', error);
        }
      };
    }
  }, [socket, dispatch]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Live City-wise AQI Dashboard
            </h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Real-time Air Quality Index monitoring for major Indian metropolitan cities. 
              Track pollution levels, trends, and get live environmental data updates.
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Connection Status */}
        <ConnectionStatus isConnected={isConnected} />
        
        {/* Stats Cards */}
        <StatsCard />
        
        {/* Dashboard Grid */}
        <div className="space-y-8">
          {/* AQI Table */}
          <div className="w-full">
            <AQITable />
          </div>
          
          {/* AQI Chart */}
          <div className="w-full">
            <AQIChart />
          </div>
        </div>
        
        {/* AQI Information Panel */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Air Quality Index Scale</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { range: '0-50', status: 'Good', color: 'bg-green-500', textColor: 'text-green-600' },
              { range: '51-100', status: 'Moderate', color: 'bg-lime-500', textColor: 'text-lime-600' },
              { range: '101-200', status: 'Unhealthy for Sensitive', color: 'bg-yellow-500', textColor: 'text-yellow-600' },
              { range: '201-300', status: 'Unhealthy', color: 'bg-orange-500', textColor: 'text-orange-600' },
              { range: '301-400', status: 'Very Unhealthy', color: 'bg-red-500', textColor: 'text-red-600' },
              { range: '401-500', status: 'Hazardous', color: 'bg-red-800', textColor: 'text-red-800' },
            ].map((item) => (
              <div key={item.range} className="text-center p-3 bg-gray-50 rounded-lg">
                <div className={`w-4 h-4 ${item.color} rounded mx-auto mb-2`}></div>
                <div className="text-xs font-medium text-gray-700">{item.range}</div>
                <div className={`text-xs font-semibold ${item.textColor}`}>{item.status}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-300">
              © 2024 AQI Dashboard. Real-time environmental monitoring for a healthier future.
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Data sourced from environmental monitoring stations across India
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
