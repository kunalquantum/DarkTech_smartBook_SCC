import React from 'react';
import { motion } from 'framer-motion';

const CircuitDiagram = ({ voltage, current, resistance, isBulbOn }) => {
    // Basic circuit SVG
    // Bulb brightness based on current (clamped 0-1)
    const brightness = Math.min(current / 5, 1);

    return (
        <div className="relative w-full h-64 bg-gray-900 rounded-lg flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 400 200" className="w-full h-full">
                {/* Wire Path */}
                <path d="M 50 100 L 150 100" stroke="#fbbf24" strokeWidth="4" fill="none" />
                <path d="M 250 100 L 350 100" stroke="#fbbf24" strokeWidth="4" fill="none" />

                <path d="M 50 100 L 50 50 L 350 50 L 350 100" stroke="#fbbf24" strokeWidth="4" fill="none" />
                <path d="M 50 100 L 50 150 L 150 150" stroke="#fbbf24" strokeWidth="4" fill="none" />
                <path d="M 250 150 L 350 150 L 350 100" stroke="#fbbf24" strokeWidth="4" fill="none" />

                {/* Battery */}
                <g transform="translate(180, 135)">
                    <line x1="0" y1="0" x2="40" y2="0" stroke="#fbbf24" strokeWidth="4" />
                    <line x1="10" y1="-10" x2="10" y2="25" stroke="white" strokeWidth="2" /> {/* Negative */}
                    <line x1="30" y1="-20" x2="30" y2="35" stroke="white" strokeWidth="2" /> {/* Positive */}
                    <text x="15" y="50" fill="white" fontSize="12" textAnchor="middle">{voltage}V</text>
                </g>

                {/* Resistor / Bulb */}
                <g transform="translate(180, 80)">
                    {/* Bulb Circle */}
                    <circle cx="20" cy="20" r="15" stroke="white" strokeWidth="2" fill={`rgba(255, 255, 0, ${brightness})`} />
                    {/* Filament */}
                    <path d="M 12 25 L 15 15 L 20 25 L 25 15 L 28 25" stroke="white" strokeWidth="1" fill="none" />
                    <text x="20" y="-10" fill="white" fontSize="12" textAnchor="middle">{resistance}Ω</text>
                </g>

                {/* Animated Electrons */}
                {current > 0 && (
                    <motion.circle
                        cx="0" cy="0" r="4" fill="#3b82f6"
                        initial={{ offsetDistance: "0%" }}
                        animate={{ offsetDistance: "100%" }}
                        transition={{
                            duration: Math.max(0.5, 2 - current * 0.2), // Faster current = faster animation
                            repeat: Infinity,
                            ease: "linear"
                        }}
                        style={{ offsetPath: "path('M 50 150 L 150 150 M 250 150 L 350 150 L 350 50 L 50 50 L 50 150')" }}
                    />
                )}
            </svg>
            <div className="absolute top-4 right-4 text-yellow-400 font-mono">
                I = {current}A
            </div>
        </div>
    );
};

export default CircuitDiagram;
