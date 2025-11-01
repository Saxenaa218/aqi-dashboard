import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import HistoryChart from '../../components/HistoryChart';
import Table from '../../components/Table';
import ThemeToggle from '../../components/ThemeToggle';
import { useSocket } from '../../hooks';
import { setHistoryObject } from '../../redux';
import { StateTypes } from '../../redux';
import "./Home.scss";

const Home: React.FC = () => {
    const theme = useSelector((state: StateTypes) => state.theme);
    const socket = useSocket();
    
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    if (socket) {
        socket.onmessage = (event: MessageEvent) => {
            setHistoryObject(JSON.parse(event.data));
        };
    }

    return (
        <div className="home">
            <ThemeToggle />
            <header>
                <h2>Live City wise AQI Chart (Air Quality Index)</h2>
            </header>
            <main className="body">
                <Table />
                <HistoryChart />
            </main>
        </div>
    )
}

export default Home;