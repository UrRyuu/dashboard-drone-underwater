import React from 'react';
import Chart from 'react-apexcharts';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

export function TelemetryGraph({ data, timeRange, onTimeRangeChange }) {
    const ranges = ['Minute', 'Hour', 'Day'];

    const chartOptions = {
        chart: {
            type: 'area',
            height: 300,
            toolbar: { show: false },
            zoom: { enabled: false },
            fontFamily: 'inherit',
            background: 'transparent'
        },
        colors: ['#8b5cf6', '#10b981', '#f59e0b'],
        dataLabels: { enabled: false },
        stroke: { curve: 'smooth', width: 2 },
        fill: {
            type: 'gradient',
            gradient: {
                shadeIntensity: 1,
                opacityFrom: 0.4,
                opacityTo: 0.05,
                stops: [0, 90, 100]
            }
        },
        grid: {
            borderColor: 'rgba(255,255,255,0.05)',
            strokeDashArray: 3,
            xaxis: { lines: { show: false } }
        },
        xaxis: {
            categories: data.map(d => d.time),
            labels: {
                style: { colors: '#94a3b8', fontSize: '10px' },
                rotate: 0,
                hideOverlappingLabels: true
            },
            axisBorder: { show: false },
            axisTicks: { show: false },
            tooltip: { enabled: false }
        },
        yaxis: {
            labels: {
                style: { colors: '#94a3b8', fontSize: '10px' },
                formatter: (val) => val.toFixed(1)
            }
        },
        theme: { mode: 'dark' },
        tooltip: {
            theme: 'dark',
            x: { show: false },
            style: { fontSize: '12px' },
            y: {
                formatter: (val) => val.toFixed(2)
            }
        },
        legend: {
            position: 'top',
            horizontalAlign: 'right',
            labels: { colors: '#cbd5e1' }
        }
    };

    const series = [
        {
            name: 'Depth (m)',
            data: data.map(d => d.depth || 0)
        },
        {
            name: 'Temperature (°C)',
            data: data.map(d => d.temp || 0)
        },
        {
            name: 'Pressure (bar)',
            data: data.map(d => d.pressure || 0)
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="col-span-1 lg:col-span-2 bg-theme-card/50 backdrop-blur-md border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-xl"
        >
            <div className="flex justify-between items-center mb-2">
                <div>
                    <h2 className="text-white font-bold tracking-wide text-lg">Telemetry Analysis</h2>
                    <p className="text-slate-400 text-xs mt-1">Real-time sensor data</p>
                </div>
                <div className="flex gap-1 bg-slate-900/50 p-1 rounded-lg z-10">
                    {ranges.map((range) => (
                        <button
                            key={range}
                            onClick={() => onTimeRangeChange(range)}
                            className={cn(
                                "px-4 py-1.5 text-xs font-semibold rounded-md transition-all",
                                timeRange === range
                                    ? "bg-theme-accent text-white shadow-lg shadow-purple-900/20"
                                    : "text-slate-400 hover:text-white hover:bg-white/5"
                            )}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-[320px] w-full -ml-2">
                <Chart options={chartOptions} series={series} type="area" height="100%" width="100%" />
            </div>
        </motion.div>
    );
}
