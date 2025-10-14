'use client';

import React from 'react';
import { useAppSelector } from '@/lib/redux/hooks';
import { AQIData } from '@/lib/redux/types';
import { getAQIColorClass, getAQIStatusText, formatDateTime, getAQIBgColor } from '@/lib/utils';

const tableHeadings: string[] = [
  "City", "Current AQI", "Status", "Last Updated"
];

const AQITable: React.FC = () => {
  const historyObject = useAppSelector((state) => state.aqi.historyObject);
  const historyArr = Object.keys(historyObject);

  if (historyArr.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Current AQI Data</h2>
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading AQI data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-blue-700">
        <h2 className="text-xl font-semibold text-white">Current AQI Data</h2>
        <p className="text-blue-100 text-sm mt-1">Real-time air quality index for major cities</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {tableHeadings.map((heading: string) => (
                <th key={heading} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {historyArr.map((cityName: string) => {
              const historyItemLastIndex: number = historyObject[cityName].length - 1;
              const item: AQIData = historyObject[cityName][historyItemLastIndex];
              return (
                <tr key={`${item.city}-${item.aqi}`} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{item.city}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${getAQIBgColor(item.aqi)} ${getAQIColorClass(item.aqi)}`}>
                      {item.aqi.toFixed(2)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getAQIBgColor(item.aqi)} ${getAQIColorClass(item.aqi)}`}>
                      {getAQIStatusText(item.aqi)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatDateTime(item.timeStamp)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AQITable;
