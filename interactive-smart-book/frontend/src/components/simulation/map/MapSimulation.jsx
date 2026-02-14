import React, { useState } from 'react';
import Layout from '../../layout/Layout';
import { districtData, overlays } from './MapData';
import { motion } from 'framer-motion';

const MapSimulation = () => {
    const [activeOverlay, setActiveOverlay] = useState('none');
    const [selectedDistrict, setSelectedDistrict] = useState(null);
    const [quizMode, setQuizMode] = useState(false);
    const [quizTarget, setQuizTarget] = useState(null);
    const [score, setScore] = useState(0);

    const handleDistrictClick = (district) => {
        if (district.isBackground) return;

        if (quizMode) {
            if (district.id === quizTarget.id) {
                setScore(s => s + 10);
                startNewQuizRound();
                alert("Correct!");
            } else {
                alert("Try Again!");
            }
        } else {
            setSelectedDistrict(district);
        }
    };

    const startNewQuizRound = () => {
        const targets = districtData.filter(d => !d.isBackground);
        const randomTarget = targets[Math.floor(Math.random() * targets.length)];
        setQuizTarget(randomTarget);
    };

    const toggleQuizMode = () => {
        setQuizMode(!quizMode);
        if (!quizMode) {
            startNewQuizRound();
            setScore(0);
            setSelectedDistrict(null);
        } else {
            setQuizTarget(null);
        }
    };

    const getDistrictColor = (district) => {
        if (district.isBackground) return '#f3f4f6';
        if (activeOverlay === 'agriculture') return overlays.agriculture.color; // Simplify logic for demo
        if (activeOverlay === 'industry') return overlays.industry.color;
        if (activeOverlay === 'rivers') return overlays.rivers.color;
        return '#cbd5e1'; // Default gray
    };

    return (
        <Layout>
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Maharashtra Interactive Map</h1>
                    <div className="space-x-4">
                        <button
                            onClick={toggleQuizMode}
                            className={`px-4 py-2 rounded font-bold ${quizMode ? 'bg-red-500 text-white' : 'bg-blue-600 text-white'}`}
                        >
                            {quizMode ? 'Exit Quiz Mode' : 'Start Map Quiz'}
                        </button>
                    </div>
                </div>

                {quizMode && (
                    <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6">
                        <p className="font-bold text-lg">Find District: <span className="text-blue-700">{quizTarget?.name}</span></p>
                        <p>Score: {score}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Controls / Info */}
                    <div className="bg-white p-6 rounded-lg shadow border border-gray-200 order-2 lg:order-1">
                        {!quizMode ? (
                            <>
                                <h2 className="text-xl font-semibold mb-4">Map Overlays</h2>
                                <div className="space-y-2">
                                    {Object.keys(overlays).map(key => (
                                        <button
                                            key={key}
                                            onClick={() => setActiveOverlay(key)}
                                            className={`w-full text-left px-4 py-3 rounded transition ${activeOverlay === key ? 'bg-blue-100 border-blue-500 border' : 'bg-gray-50 hover:bg-gray-100'}`}
                                        >
                                            <span className="font-medium capitalize">{overlays[key].label}</span>
                                        </button>
                                    ))}
                                </div>

                                {selectedDistrict && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100"
                                    >
                                        <h3 className="text-2xl font-bold text-blue-900 mb-2">{selectedDistrict.name}</h3>
                                        <div className="space-y-1 text-sm text-gray-700">
                                            <p><span className="font-semibold">Major Crop:</span> {selectedDistrict.agriculture}</p>
                                            <p><span className="font-semibold">Industry:</span> {selectedDistrict.industry}</p>
                                            <p><span className="font-semibold">River:</span> {selectedDistrict.river}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-10">
                                <p className="text-gray-500">Click on the map to answer.</p>
                            </div>
                        )}
                    </div>

                    {/* Map SVG */}
                    <div className="lg:col-span-2 bg-blue-50 rounded-lg shadow overflow-hidden relative order-1 lg:order-2 h-[500px] flex items-center justify-center">
                        <svg viewBox="0 0 400 300" className="w-full h-full">
                            {/* Background / Rest of MH */}
                            <path d="M 10 10 L 390 10 L 390 290 L 10 290 Z" fill="#e0f2fe" stroke="none" />

                            {/* Districts */}
                            {districtData.map(district => (
                                <motion.path
                                    key={district.id}
                                    d={district.path}
                                    fill={getDistrictColor(district)}
                                    stroke="white"
                                    strokeWidth="1"
                                    whileHover={{ scale: 1.05, strokeWidth: 2, stroke: "#333", zIndex: 10 }}
                                    onClick={() => handleDistrictClick(district)}
                                    className="cursor-pointer"
                                />
                            ))}
                        </svg>
                        <div className="absolute bottom-4 right-4 text-xs text-gray-400">
                            *Schematic Representation
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default MapSimulation;
