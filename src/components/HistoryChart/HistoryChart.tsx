import React, { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { StateTypes } from '../../redux'; 
import { TableItemTypes } from '../Table/types';
import { getTimeForChart } from '../../utils';
import "./HistoryChart.scss";

const HistoryChart: React.FC = () => {
    const historyObject: any = useSelector((state: StateTypes) => state.historyObject);
    const chartComponentRef = useRef<HighchartsReact.RefObject>(null);
    const [series, setSeries] = useState<any>([]);
    const [categories, setCategories] = useState<any>([]);

    useEffect(() => {
        setSeries(createSeries());
    }, [historyObject])
    
    useEffect(() => {
        const allTimeStamps = [];
        for (const each of Object.keys(historyObject)) {
            allTimeStamps.push(...historyObject[each].map((itm: TableItemTypes) => getTimeForChart(itm.timeStamp)));
        }
        setCategories(allTimeStamps);
    }, [historyObject])

    const createSeries = () => {
        const baseStructure = {
            type: "spline",
            color: 'grey',
            dashStyle: 'Solid',
            showInLegend: true,
            marker: {
                radius: 2
            }
        }
        return Object.keys(historyObject).map((itm: string) => {
            return {
                ...baseStructure,
                name: itm,
                data: historyObject[itm].map((itm: TableItemTypes) => itm.aqi)
            }
        })
    }

    type GetOptionsTypes = () => Highcharts.Options

    const getOptions: GetOptionsTypes = () => ({
        chart: {
            type: 'line',
            backgroundColor: 'transparent',
            style: {
                fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
            }
        },
        title: {
            text: 'Cities with AQI History',
            style: {
                color: '#1f2937',
                fontSize: '20px',
                fontWeight: '600'
            }
        },
        xAxis: {
            categories: categories,
            gridLineWidth: 1,
            gridLineColor: '#f3f4f6'
        },
        yAxis: {
            title: {
                text: 'AQI (Air Quality Index)',
                style: {
                    color: '#4b5563'
                }
            },
            gridLineColor: '#f3f4f6'
        },
        tooltip: {
            borderColor: '#2c3e50',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            style: {
                color: '#1f2937'
            }
        },
        plotOptions: {
            line: {
                dataLabels: {
                    enabled: true
                },
                enableMouseTracking: true
            }
        },
        series: series,
        credits: {
            enabled: false
        }
    })
    
    return (
        <section className="history-chart">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">Historical AQI Trends</h3>
            <div className="bg-white rounded-lg p-4">
                <HighchartsReact
                    highcharts={Highcharts}
                    options={getOptions()}
                    ref={chartComponentRef}
                />
            </div>
        </section>
    )
}

export default HistoryChart;