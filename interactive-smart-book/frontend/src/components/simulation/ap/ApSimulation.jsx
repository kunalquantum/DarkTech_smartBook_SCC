import React, { useState, useEffect } from 'react';
import { generateAPSequence, calculateNthTerm, calculateSum } from '../../../core/math/sequences';
import APGraph from './APGraph';
import Layout from '../../layout/Layout';

const APSimulation = () => {
    const [a, setA] = useState(2);
    const [d, setD] = useState(3);
    const [n, setN] = useState(10);
    const [sequence, setSequence] = useState([]);
    const [sum, setSum] = useState(0);
    const [nthTerm, setNthTerm] = useState(0);

    useEffect(() => {
        // Enforce limits for visualization
        const safeN = Math.min(Math.max(n, 1), 50);
        const seq = generateAPSequence(Number(a), Number(d), safeN);
        setSequence(seq);
        setSum(calculateSum(Number(a), Number(d), safeN));
        setNthTerm(calculateNthTerm(Number(a), Number(d), safeN));
    }, [a, d, n]);

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Arithmetic Progression Lab</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Controls */}
                    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
                        <h2 className="text-xl font-semibold mb-4 text-blue-600">Parameters</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">First Term (a)</label>
                                <input
                                    type="number"
                                    value={a}
                                    onChange={(e) => setA(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                />
                                <input
                                    type="range" min="-50" max="50" value={a} onChange={(e) => setA(e.target.value)}
                                    className="w-full mt-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Common Difference (d)</label>
                                <input
                                    type="number"
                                    value={d}
                                    onChange={(e) => setD(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                />
                                <input
                                    type="range" min="-20" max="20" value={d} onChange={(e) => setD(e.target.value)}
                                    className="w-full mt-2"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Number of Terms (n)</label>
                                <input
                                    type="number"
                                    value={n}
                                    min="1" max="50"
                                    onChange={(e) => setN(e.target.value)}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2 border"
                                />
                                <input
                                    type="range" min="1" max="50" value={n} onChange={(e) => setN(e.target.value)}
                                    className="w-full mt-2"
                                />
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-gray-100">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Formulas</h3>
                            <div className="text-sm text-gray-600 space-y-2 bg-gray-50 p-3 rounded">
                                <p><span className="font-semibold">Tn = </span> a + (n-1)d</p>
                                <p><span className="font-semibold">Sn = </span> n/2 * (2a + (n-1)d)</p>
                            </div>
                        </div>
                    </div>

                    {/* Visualization */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Summary Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                                <p className="text-sm text-blue-600 font-medium">nth Term (T{n})</p>
                                <p className="text-2xl font-bold text-blue-900">{nthTerm}</p>
                                <p className="text-xs text-blue-400 mt-1">
                                    {a} + ({n}-1)*{d}
                                </p>
                            </div>
                            <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                                <p className="text-sm text-green-600 font-medium">Sum of Terms (S{n})</p>
                                <p className="text-2xl font-bold text-green-900">{sum}</p>
                            </div>
                        </div>

                        {/* Graph */}
                        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900 mb-4">Sequence Visualization</h3>
                            <APGraph sequence={sequence} />
                        </div>

                        {/* Sequence List */}
                        <div className="bg-white p-4 rounded-lg shadow border border-gray-200">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Generated Sequence</h3>
                            <div className="flex flex-wrap gap-2 text-sm">
                                {sequence.map((term, idx) => (
                                    <span key={idx} className="px-2 py-1 bg-gray-100 rounded text-gray-700 font-mono">
                                        {term}{idx < sequence.length - 1 ? ',' : ''}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default APSimulation;
