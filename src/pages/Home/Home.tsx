import React from 'react';
import { Button } from '../../components/ui/button';
import { Refresh, Download, Filter } from 'lucide-react';
import HistoryChart from '../../components/HistoryChart';
import Table from '../../components/Table';
import { useSocket } from '../../hooks';
import { setHistoryObject } from '../../redux';
import "./Home.scss";

const Home: React.FC = () => {
    const socket = useSocket();
    if (socket) {
        socket.onmessage = (event: MessageEvent) => {
            setHistoryObject(JSON.parse(event.data));
        };
    }

    const handleRefreshData = () => {
        console.log('Refreshing AQI data...');
        // Add refresh logic here
    };

    const handleExportData = () => {
        console.log('Exporting data...');
        // Add export logic here
    };

    const handleFilterData = () => {
        console.log('Filtering data...');
        // Add filter logic here
    };

    return (
        <div className="home">
            <header>
                <h2>Live City wise AQI Chart (Air Quality Index)</h2>
                <div className="flex gap-2 mt-4">
                    <Button 
                        onClick={handleRefreshData}
                        variant="default"
                        size="default"
                        className="flex items-center gap-2"
                    >
                        <Refresh size={16} />
                        Refresh Data
                    </Button>
                    <Button 
                        onClick={handleExportData}
                        variant="outline"
                        size="default"
                        className="flex items-center gap-2"
                    >
                        <Download size={16} />
                        Export
                    </Button>
                    <Button 
                        onClick={handleFilterData}
                        variant="secondary"
                        size="default"
                        className="flex items-center gap-2"
                    >
                        <Filter size={16} />
                        Filter
                    </Button>
                </div>
            </header>
            <main className="body">
                <Table />
                <HistoryChart />
            </main>
        </div>
    )
}

export default Home;