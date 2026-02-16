<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$type = $_GET['data'] ?? 'telemetry';
$range = $_GET['range'] ?? 'Minute';

if ($type === 'telemetry') {
    $data = [];
    $count = 20; // Number of data points
    
    // Generate different data shapes based on range
    for ($i = 0; $i < $count; $i++) {
        $label = '';
        $val = 0;

        if ($range === 'Minute') {
            $label = (20 - $i) . 's';
            // Fast "noisy" data for minutes
            $val = 50 + sin($i * 0.5) * 20 + rand(-5, 5); 
        } elseif ($range === 'Hour') {
            $label = (20 - $i) . 'm';
            // Smoother data for hours
            $val = 60 + cos($i * 0.2) * 30 + rand(-2, 2);
        } elseif ($range === 'Day') {
            $label = (20 - $i) . 'h';
            // Trend data for days
            $val = 40 + ($i * 2) + rand(-10, 10);
        }

        $data[] = [
            'time' => $label,
            'value' => max(0, min(100, (int)$val))
        ];
    }
    
    echo json_encode($data);

} elseif ($type === 'stats') {
    echo json_encode([
        'ph' => [
            'value' => number_format(rand(65, 85) / 10, 1),
            'status' => 'Normal'
        ],
        'air_quality' => [
            'value' => rand(200, 300),
            'status' => 'Good'
        ],
        'soil_moisture' => [
            'value' => rand(10, 30) . '%',
            'status' => 'Optimal'
        ],
        'energy' => [
            'value' => rand(12, 18) . 'kW',
            'battery' => rand(20, 100) . '%'
        ]
    ]);

} elseif ($type === 'logs') {
    $logs = [
        ['level' => 'INFO', 'msg' => 'Data stream frequency adjusted to 1Hz.'],
        ['level' => 'SUCCESS', 'msg' => 'Water Sample #402 Analyzed. Details uploaded.'],
        ['level' => 'WARN', 'msg' => 'Wind gust detected (14m/s). Stabilizing...'],
        ['level' => 'SYS', 'msg' => 'Battery efficiency computed.'],
        ['level' => 'INFO', 'msg' => 'Connection established with remote server.'],
        ['level' => 'ERROR', 'msg' => 'Sensor calibration failed. Retrying...'],
        ['level' => 'SYS', 'msg' => 'Firmware update check: Up to date.'],
        ['level' => 'INFO', 'msg' => 'GPS Signal Locked: 14 Satellites.'],
    ];
    
    // Return random subset
    shuffle($logs);
    echo json_encode(array_slice($logs, 0, 3));

} else {
    echo json_encode(['error' => 'Invalid data type']);
}
?>
