import React from 'react';
import HistoryChart from '../../components/HistoryChart';
import Table from '../../components/Table';
import TailwindTest from '../../components/TailwindTest';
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

    return (
        <div className="home container mx-auto px-4 py-8">
            <header className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Live City wise AQI Chart</h2>
                <p className="text-gray-600">Air Quality Index</p>
            </header>
            
            {/* Tailwind CSS Integration Test */}
            <div className="mb-8">
                <TailwindTest />
            </div>

            <main className="body space-y-8">
                <div className="bg-white rounded-lg shadow-md p-6">
                    <Table />
                </div>
                <div className="bg-white rounded-lg shadow-md p-6">
                    <HistoryChart />
                </div>
            </main>
        </div>
    )
}

export default Home;