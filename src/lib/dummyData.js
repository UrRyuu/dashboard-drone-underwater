export const getDummyTelemetry = (range) => {
    // Generate some random data points based on range
    const now = new Date();
    const data = [];
    const count = range === 'Hour' ? 60 : range === 'Day' ? 24 : 30; // 30 for minute/default

    for (let i = 0; i < count; i++) {
        const time = new Date(now.getTime() - i * (range === 'Hour' ? 60000 : range === 'Day' ? 3600000 : 2000));
        data.push({
            time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
            depth: 50 + Math.random() * 20 - 10,
            temp: 20 + Math.random() * 5 - 2.5,
            pressure: 10 + Math.random() * 2 - 1,
            battery: 100 - (i * 0.5) // draining battery
        });
    }
    return data.reverse();
};

export const getDummyStats = () => {
    return {
        ph: { value: (7 + Math.random() * 0.5 - 0.25).toFixed(2), status: 'Normal' },
        air_quality: { value: Math.floor(90 + Math.random() * 10), status: 'Good' },
        soil_moisture: { value: Math.floor(40 + Math.random() * 20), status: 'Dry' },
        energy: { value: '120W', battery: '85%' }
    };
};

export const getDummyLogs = () => {
    const messages = [
        "System check initiated...",
        "Calibration sequence started.",
        "Sensors online.",
        "Connection established.",
        "Data stream active.",
        "Warning: Minor pressure fluctuation.",
        "Stabilizing...",
        "Routine diagnostic complete.",
        "Battery level optimal.",
        "Depth hold engaged."
    ];

    // Generate a few random logs
    const logs = [];
    for (let i = 0; i < 5; i++) {
        logs.push({
            id: i,
            time: new Date().toLocaleTimeString(),
            level: Math.random() > 0.8 ? 'WARN' : 'INFO',
            msg: messages[Math.floor(Math.random() * messages.length)]
        });
    }
    return logs;
};
