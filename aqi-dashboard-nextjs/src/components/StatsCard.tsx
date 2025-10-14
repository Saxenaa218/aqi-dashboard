'use client';

import React from 'react';
import { useAppSelector } from '@/lib/redux/hooks';

const StatsCard: React.FC = () => {
  const historyObject = useAppSelector((state) => state.aqi.historyObject);
  const cities = Object.keys(historyObject);

  if (cities.length === 0) {
    return null;
  }

  const currentAQIValues = cities.map(city => {
    const cityData = historyObject[city];
    return cityData[cityData.length - 1]?.aqi || 0;
  });

  const avgAQI = currentAQIValues.reduce((sum, aqi) => sum + aqi, 0) / currentAQIValues.length;
  const maxAQI = Math.max(...currentAQIValues);
  const minAQI = Math.min(...currentAQIValues);

  const getWorstCity = () => {
    const worstAQI = Math.max(...currentAQIValues);
    const worstCityIndex = currentAQIValues.indexOf(worstAQI);
    return cities[worstCityIndex];
  };

  const getBestCity = () => {
    const bestAQI = Math.min(...currentAQIValues);
    const bestCityIndex = currentAQIValues.indexOf(bestAQI);
    return cities[bestCityIndex];
  };

  const stats = [
    {
      label: 'Cities Monitored',
      value: cities.length,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
    },
    {
      label: 'Average AQI',
      value: avgAQI.toFixed(1),
      color: 'text-purple-600',
      bg: 'bg-purple-100',
    },
    {
      label: 'Highest AQI',
      value: maxAQI.toFixed(1),
      color: 'text-red-600',
      bg: 'bg-red-100',
      subtitle: getWorstCity(),
    },
    {
      label: 'Lowest AQI',
      value: minAQI.toFixed(1),
      color: 'text-green-600',
      bg: 'bg-green-100',
      subtitle: getBestCity(),
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-white rounded-lg shadow-lg p-4 text-center"
        >
          <div className={`w-12 h-12 ${stat.bg} rounded-full flex items-center justify-center mx-auto mb-3`}>
            <span className={`text-xl font-bold ${stat.color}`}>
              {typeof stat.value === 'number' ? stat.value : stat.value.split('.')[0]}
            </span>
          </div>
          <p className="text-xs text-gray-600 mb-1">{stat.label}</p>
          <p className={`text-lg font-semibold ${stat.color}`}>{stat.value}</p>
          {stat.subtitle && (
            <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
          )}
        </div>
      ))}
    </div>
  );
};

export default StatsCard;
