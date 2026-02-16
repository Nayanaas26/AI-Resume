import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';

const ReadinessChart = () => {
    const score = 72;
    const radius = 80;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <Card className="h-full flex flex-col items-center justify-center p-6">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg font-medium text-gray-500">Overall Readiness</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-4 relative">
                <div className="relative">
                    {/* Background Circle */}
                    <svg className="transform -rotate-90 w-48 h-48">
                        <circle
                            cx="96"
                            cy="96"
                            r={radius}
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            className="text-gray-100"
                        />
                        {/* Progress Circle */}
                        <circle
                            cx="96"
                            cy="96"
                            r={radius}
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            className="text-indigo-600 transition-all duration-1000 ease-out"
                            strokeLinecap="round"
                        />
                    </svg>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                        <span className="text-4xl font-bold text-gray-900">{score}</span>
                        <span className="text-xl text-gray-400">/100</span>
                    </div>
                </div>
                <p className="mt-4 text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    Readiness Score
                </p>
            </CardContent>
        </Card>
    );
};

export default ReadinessChart;
