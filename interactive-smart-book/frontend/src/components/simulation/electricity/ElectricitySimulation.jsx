import React, { useState, useEffect } from 'react';
import Layout from '../../layout/Layout';
import CircuitDiagram from './CircuitDiagram';
import { calculateCurrent } from '../../../core/math/physics';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const ElectricitySimulation = () => {
    const [voltage, setVoltage] = useState(12);
    const [resistance, setResistance] = useState(10);
    const [current, setCurrent] = useState(0);
    const [graphData, setGraphData] = useState([]);

    useEffect(() => {
        const i = calculateCurrent(voltage, resistance);
        setCurrent(i);

        // Update graph data (mocking a V-I curve for constant R)
        // I = V/R -> y = (1/R)x
        const data = [];
        for (let v = 0; v <= 24; v += 2) {
            data.push({ v: v, i: calculateCurrent(v, resistance) });
        }
        setGraphData(data);

    }, [voltage, resistance]);

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Ohm's Law Lab</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Controls */}
                    <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
                        <h2 className="text-lg font-semibold mb-4 text-yellow-600">Circuit Controls</h2>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Voltage (V): {voltage}V</label>
                                <input
                                    type="range" min="0" max="24" step="0.5"
                                    value={voltage} onChange={(e) => setVoltage(Number(e.target.value))}
                                    className="w-full mt-2 accent-yellow-500"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Resistance (Ω): {resistance}Ω</label>
                                <input
                                    type="range" min="1" max="100" step="1"
                                    value={resistance} onChange={(e) => setResistance(Number(e.target.value))}
                                    className="w-full mt-2 accent-blue-500"
                                />
                            </div>
                        </div>

                        <div className="mt-8 p-4 bg-gray-50 rounded">
                            <p className="font-mono text-center text-lg">I = V / R</p>
                            <p className="font-mono text-center text-xl font-bold mt-2">
                                {current}A = {voltage}V / {resistance}Ω
                            </p>
                        </div>
                    </div>

                    {/* Visuals */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-gray-100 p-4 rounded-lg shadow">
                            <h3 className="text-md font-medium text-gray-700 mb-2">Live Circuit</h3>
                            <CircuitDiagram voltage={voltage} resistance={resistance} current={current} />
                        </div>

                        <div className="bg-white p-4 rounded-lg shadow border border-gray-200 h-64">
                            <h3 className="text-md font-medium text-gray-700 mb-2">V vs I Graph (Constant R={resistance}Ω)</h3>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={graphData}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="v" label={{ value: 'Voltage (V)', position: 'insideBottom', offset: -5 }} />
                                    <YAxis label={{ value: 'Current (A)', angle: -90, position: 'insideLeft' }} />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="i" stroke="#f59e0b" strokeWidth={2} dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default ElectricitySimulation;
