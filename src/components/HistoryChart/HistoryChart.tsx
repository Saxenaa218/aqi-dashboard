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
    const theme = useSelector((state: StateTypes) => state.theme);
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

    const getOptions: GetOptionsTypes = () => {
        const isDark = theme === 'dark';
        return {
            chart: {
                type: 'line',
                backgroundColor: isDark ? '#16213e' : '#ffffff',
            },
            title: {
                text: 'Cities with AQI history',
                style: {
                    color: isDark ? '#eaeaea' : '#333333'
                }
            },
            xAxis: {
                categories: categories,
                labels: {
                    style: {
                        color: isDark ? '#b8b8b8' : '#666666'
                    }
                },
                gridLineColor: isDark ? '#2d3748' : '#e6e6e6',
                lineColor: isDark ? '#2d3748' : '#ccd6eb',
            },
            yAxis: {
                title: {
                    text: 'AQI (Air quality index)',
                    style: {
                        color: isDark ? '#eaeaea' : '#666666'
                    }
                },
                labels: {
                    style: {
                        color: isDark ? '#b8b8b8' : '#666666'
                    }
                },
                gridLineColor: isDark ? '#2d3748' : '#e6e6e6',
            },
            tooltip: {
                borderColor: isDark ? '#2d3748' : '#2c3e50',
                backgroundColor: isDark ? '#0f3460' : '#ffffff',
                style: {
                    color: isDark ? '#eaeaea' : '#333333'
                }
            },
            legend: {
                itemStyle: {
                    color: isDark ? '#eaeaea' : '#333333'
                },
                itemHoverStyle: {
                    color: isDark ? '#ffffff' : '#000000'
                }
            },
            plotOptions: {
                line: {
                    dataLabels: {
                        enabled: true,
                        style: {
                            color: isDark ? '#eaeaea' : '#333333',
                            textOutline: 'none'
                        }
                    },
                    enableMouseTracking: true
                }
            },
            series: series,
            credits: {
                enabled: false
            }
        };
    }
    return (
        <section className="history-chart">
            <HighchartsReact
                highcharts={Highcharts}
                options={getOptions()}
                ref={chartComponentRef}
            />
        </section>
    )
}

export default HistoryChart;