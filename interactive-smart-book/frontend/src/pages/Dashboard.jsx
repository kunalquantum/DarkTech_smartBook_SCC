import React from 'react';
import Layout from '../components/layout/Layout';

const Dashboard = () => {
    return (
        <Layout>
            <div className="px-4 py-6 sm:px-0">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">Welcome Back, Student!</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Mastery Card */}
                    <div className="bg-white overflow-hidden shadow rounded-lg p-6 border-l-4 border-green-500">
                        <h3 className="text-lg font-medium text-gray-900">Overall Mastery</h3>
                        <p className="mt-2 text-3xl font-semibold text-green-600">72%</p>
                        <p className="text-sm text-gray-500 mt-1">Keep practicing to reach 90%</p>
                    </div>

                    {/* Probability Card */}
                    <div className="bg-white overflow-hidden shadow rounded-lg p-6 border-l-4 border-blue-500">
                        <h3 className="text-lg font-medium text-gray-900">Predicted Marks</h3>
                        <p className="mt-2 text-3xl font-semibold text-blue-600">85/100</p>
                        <p className="text-sm text-gray-500 mt-1">Based on recent quizzes</p>
                    </div>

                    {/* Next Goal */}
                    <div className="bg-white overflow-hidden shadow rounded-lg p-6 border-l-4 border-purple-500">
                        <h3 className="text-lg font-medium text-gray-900">Recommended Focus</h3>
                        <p className="mt-2 text-xl font-semibold text-purple-600">Arithmetic Progression</p>
                        <button className="mt-4 w-full bg-purple-600 text-white py-2 px-4 rounded hover:bg-purple-700 transition">
                            Start Simulation
                        </button>
                    </div>
                </div>

                {/* Recent Chapters */}
                <div className="mt-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Chapters</h2>
                    <div className="bg-white shadow overflow-hidden sm:rounded-md">
                        <ul className="divide-y divide-gray-200">
                            {[1, 2, 3].map((item) => (
                                <li key={item}>
                                    <div className="px-4 py-4 sm:px-6 hover:bg-gray-50 transition cursor-pointer">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium text-blue-600 truncate">
                                                Chapter {item}: Algebra Basics
                                            </p>
                                            <div className="ml-2 flex-shrink-0 flex">
                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                                                    Completed
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Dashboard;
