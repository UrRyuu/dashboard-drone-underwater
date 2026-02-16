import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { TelemetryGraph } from './components/TelemetryGraph';
import { LogPanel } from './components/LogPanel';
import { MetricCard } from './components/MetricCard';
import { Activity, Droplets, Wind, Zap } from 'lucide-react';
import { getDummyTelemetry, getDummyStats, getDummyLogs } from './lib/dummyData';

function App() {
    const [telemetryData, setTelemetryData] = useState([]);
    const [logs, setLogs] = useState([]);
    const [stats, setStats] = useState(null);
    const [isInitializing, setIsInitializing] = useState(true);

    // New state for time range
    const [timeRange, setTimeRange] = useState('Minute');

    // Mock Init Effect
    useEffect(() => {
        const timer = setTimeout(() => {
            setIsInitializing(false);
        }, 3000); // 3 seconds initialization
        return () => clearTimeout(timer);
    }, []);


    const fetchData = async () => {
        try {

            const tData = getDummyTelemetry(timeRange);
            const sData = getDummyStats();
            const lData = getDummyLogs();

            setTelemetryData(tData);
            setStats(sData);

            setLogs(prev => {
                const existingMsgs = new Set(prev.map(l => l.msg));
                const newLogs = [...prev, ...lData];
                return newLogs.slice(-50);
            });


        } catch (error) {
            console.error("Failed to fetch data:", error);
        }
    };

    useEffect(() => {
        if (!isInitializing) {
            fetchData();
            // Set up an interval to refresh data periodically
            const interval = setInterval(fetchData, 2000);
            return () => clearInterval(interval);
        }
    }, [timeRange, isInitializing]);


    if (isInitializing) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-slate-950 text-emerald-500 font-mono">
                <div className="text-4xl font-bold tracking-widest animate-pulse mb-4">INITIALIZING SYSTEM</div>
                <div className="w-64 h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 animate-[progress_3s_ease-in-out_infinite]" style={{ width: '100%' }}></div>
                </div>
                <div className="mt-4 text-xs tracking-widest opacity-70">
                    <div>LOADING KERNEL MODULES... OK</div>
                    <div>MOUNTING FILESYSTEM... OK</div>
                    <div>ESTABLISHING UPLINK... OK</div>
                </div>
                <style>{`
                    @keyframes progress {
                        0% { transform: translateX(-100%); }
                        50% { transform: translateX(0); }
                        100% { transform: translateX(100%); }
                    }
                `}</style>
            </div>
        );
    }

    return (
        <Layout>
            <header className="flex justify-between items-center pb-6 border-b border-white/5 mb-6">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">UNDERWATER <span className="text-theme-accent">DRONE</span></h1>
                    <p className="text-xs text-slate-500 font-medium tracking-wider mt-1 uppercase">Aquatic Drone Telemetry Unit • v1.0.0</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-xs font-bold text-emerald-400">ONLINE</span>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-theme-panel bg-slate-800 border border-white/10 flex items-center justify-center">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 opacity-80" />
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Graph & Logs */}
                <TelemetryGraph
                    data={telemetryData}
                    timeRange={timeRange}
                    onTimeRangeChange={setTimeRange}
                />
                <LogPanel logs={logs} />

                {/* Metrics Row */}
                <div className="col-span-1 lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <MetricCard
                        title="Water pH"
                        value={stats?.ph?.value || '--'}
                        status={stats?.ph?.status}
                        icon={Droplets}
                        color="text-neon-cyan"
                    />
                    <MetricCard
                        title="Air Quality"
                        value={stats?.air_quality?.value || '--'}
                        unit="AQI"
                        status={stats?.air_quality?.status}
                        icon={Wind}
                        color="text-emerald-400"
                    />
                    <MetricCard
                        title="Soil Moisture"
                        value={stats?.soil_moisture?.value || '--'}
                        status={stats?.soil_moisture?.status}
                        icon={Activity}
                        color="text-amber-400"
                    />
                    <MetricCard
                        title="Energy Consumption"
                        value={stats?.energy?.value || '--'}
                        unit={stats?.energy?.battery}
                        icon={Zap}
                        color="text-purple-400"
                    />
                </div>
            </div>
        </Layout>
    );
}

export default App;
