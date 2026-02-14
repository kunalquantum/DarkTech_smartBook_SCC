import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const APGraph = ({ sequence }) => {
    const data = sequence.map((val, idx) => ({
        term: `T${idx + 1}`,
        value: val,
    }));

    return (
        <div className="h-64 w-full bg-white p-4 roundedshadow">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="term" />
                    <YAxis />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1f2937', color: '#fff', borderRadius: '8px' }}
                        cursor={{ fill: 'transparent' }}
                    />
                    <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.value >= 0 ? '#3b82f6' : '#ef4444'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default APGraph;
