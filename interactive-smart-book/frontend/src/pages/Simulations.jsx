import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import { Zap, Map, TrendingUp } from 'lucide-react';

const Simulations = () => {
    const simulations = [
        {
            id: 1,
            title: 'Arithmetic Progression Lab',
            description: 'Visualize sequences, understand Nth term, and calculate sums interactively.',
            icon: <TrendingUp className="w-8 h-8 text-blue-500" />,
            link: '/simulations/ap',
            color: 'border-blue-500'
        },
        {
            id: 2,
            title: 'Ohm\'s Law Circuit',
            description: 'Experiment with Voltage and Resistance to see how Current changes in real-time.',
            icon: <Zap className="w-8 h-8 text-yellow-500" />,
            link: '/simulations/electricity',
            color: 'border-yellow-500'
        },
        {
            id: 3,
            title: 'Maharashtra Map Quiz',
            description: 'Explore districts, rivers, and industries with an interactive map.',
            icon: <Map className="w-8 h-8 text-green-500" />,
            link: '/simulations/map',
            color: 'border-green-500'
        }
    ];

    return (
        <Layout>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                    <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        Interactive Simulation Lab
                    </h1>
                    <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 sm:mt-4">
                        Master complex concepts through hands-on experimentation.
                    </p>
                </div>
                <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                    {simulations.map((sim) => (
                        <Link
                            key={sim.id}
                            to={sim.link}
                            className={`relative rounded-lg border-2 ${sim.color} bg-white p-6 shadow-sm hover:shadow-lg transition-shadow duration-200`}
                        >
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-50 mb-4">
                                {sim.icon}
                            </div>
                            <h3 className="text-lg font-medium text-gray-900">{sim.title}</h3>
                            <p className="mt-2 text-base text-gray-500">{sim.description}</p>
                            <div className="mt-4">
                                <span className="text-blue-600 hover:text-blue-500 text-sm font-medium">
                                    Start Experiment &rarr;
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </Layout>
    );
};

export default Simulations;
