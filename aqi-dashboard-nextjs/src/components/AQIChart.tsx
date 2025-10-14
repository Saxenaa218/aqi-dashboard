'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useAppSelector } from '@/lib/redux/hooks';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { AQIData } from '@/lib/redux/types';
import { getTimeForChart } from '@/lib/utils';

interface ChartSeries {
  type: string;
  name: string;
  data: Array<{ y: number; x: string }>;
  color: string;
  dashStyle: string;
  showInLegend: boolean;
  marker: {
    radius: number;
    symbol: string;
  };
  lineWidth: number;
}

const AQIChart: React.FC = () => {
  const historyObject = useAppSelector((state) => state.aqi.historyObject);
  const chartComponentRef = useRef<HighchartsReact.RefObject>(null);
  const [series, setSeries] = useState<ChartSeries[]>([]);

  const createSeries = useCallback((): ChartSeries[] => {
    const colors = [
      '#3B82F6', // Blue
      '#EF4444', // Red
      '#10B981', // Green
      '#F59E0B', // Yellow
      '#8B5CF6', // Purple
      '#F97316', // Orange
      '#06B6D4', // Cyan
      '#EC4899', // Pink
    ];

    return Object.keys(historyObject).map((cityName: string, index: number) => ({
      type: "spline",
      name: cityName,
      data: historyObject[cityName].map((item: AQIData) => ({
        y: item.aqi,
        x: getTimeForChart(item.timeStamp),
      })),
      color: colors[index % colors.length],
      dashStyle: 'Solid',
      showInLegend: true,
      marker: {
        radius: 4,
        symbol: 'circle',
      },
      lineWidth: 2,
    }));
  }, [historyObject]);

  useEffect(() => {
    setSeries(createSeries());
  }, [createSeries]);

  const getOptions = (): Highcharts.Options => ({
    chart: {
      type: 'spline',
      backgroundColor: '#ffffff',
      borderRadius: 8,
      spacing: [20, 20, 20, 20],
    },
    title: {
      text: 'Air Quality Index History',
      style: {
        fontSize: '20px',
        fontWeight: 'bold',
        color: '#1F2937',
      },
    },
    subtitle: {
      text: 'Real-time AQI tracking for major cities',
      style: {
        fontSize: '14px',
        color: '#6B7280',
      },
    },
    xAxis: {
      type: 'category',
      title: {
        text: 'Time',
        style: {
          fontSize: '12px',
          color: '#6B7280',
        },
      },
      labels: {
        rotation: -45,
        style: {
          fontSize: '10px',
          color: '#6B7280',
        },
      },
      gridLineWidth: 1,
      gridLineColor: '#F3F4F6',
    },
    yAxis: {
      title: {
        text: 'AQI (Air Quality Index)',
        style: {
          fontSize: '12px',
          color: '#6B7280',
        },
      },
      labels: {
        style: {
          fontSize: '11px',
          color: '#6B7280',
        },
      },
      gridLineWidth: 1,
      gridLineColor: '#F3F4F6',
      plotBands: [
        {
          from: 0,
          to: 50,
          color: 'rgba(34, 197, 94, 0.1)',
          label: {
            text: 'Good',
            style: {
              color: '#22C55E',
              fontSize: '10px',
            },
          },
        },
        {
          from: 51,
          to: 100,
          color: 'rgba(132, 204, 22, 0.1)',
          label: {
            text: 'Moderate',
            style: {
              color: '#84CC16',
              fontSize: '10px',
            },
          },
        },
        {
          from: 101,
          to: 200,
          color: 'rgba(251, 191, 36, 0.1)',
          label: {
            text: 'Unhealthy for Sensitive',
            style: {
              color: '#FBBF24',
              fontSize: '10px',
            },
          },
        },
        {
          from: 201,
          to: 300,
          color: 'rgba(249, 115, 22, 0.1)',
          label: {
            text: 'Unhealthy',
            style: {
              color: '#F97316',
              fontSize: '10px',
            },
          },
        },
        {
          from: 301,
          to: 500,
          color: 'rgba(239, 68, 68, 0.1)',
          label: {
            text: 'Very Unhealthy',
            style: {
              color: '#EF4444',
              fontSize: '10px',
            },
          },
        },
      ],
    },
    tooltip: {
      backgroundColor: '#FFFFFF',
      borderColor: '#E5E7EB',
      borderRadius: 8,
      shadow: true,
      useHTML: true,
      formatter: function () {
        return `
          <div class="p-2">
            <div class="font-semibold text-gray-800">${this.series.name}</div>
            <div class="text-sm text-gray-600">Time: ${this.x}</div>
            <div class="text-sm font-medium text-blue-600">AQI: ${this.y?.toFixed(2)}</div>
          </div>
        `;
      },
    },
    plotOptions: {
      spline: {
        dataLabels: {
          enabled: false,
        },
        enableMouseTracking: true,
        animation: {
          duration: 1000,
        },
      },
    },
    legend: {
      layout: 'horizontal',
      align: 'center',
      verticalAlign: 'bottom',
      borderWidth: 0,
      itemStyle: {
        fontSize: '12px',
        color: '#374151',
      },
    },
    series: series as Highcharts.SeriesOptionsType[],
    credits: {
      enabled: false,
    },
    responsive: {
      rules: [
        {
          condition: {
            maxWidth: 768,
          },
          chartOptions: {
            legend: {
              layout: 'vertical',
              align: 'center',
              verticalAlign: 'bottom',
            },
          },
        },
      ],
    },
  });

  if (Object.keys(historyObject).length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">AQI History Chart</h2>
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading chart data...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="px-6 py-4 bg-gradient-to-r from-green-600 to-blue-600">
        <h2 className="text-xl font-semibold text-white">AQI History Chart</h2>
        <p className="text-green-100 text-sm mt-1">Historical air quality trends for major cities</p>
      </div>
      
      <div className="p-6">
        <HighchartsReact
          highcharts={Highcharts}
          options={getOptions()}
          ref={chartComponentRef}
        />
      </div>
    </div>
  );
};

export default AQIChart;
