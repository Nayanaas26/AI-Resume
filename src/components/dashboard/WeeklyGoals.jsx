import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Progress } from '../ui/progress';

const WeeklyGoals = () => {
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const activity = [true, true, true, false, true, false, false];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Weekly Goals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-sm font-medium text-gray-700">Problems Solved</span>
                        <span className="text-sm text-gray-500">12/20 this week</span>
                    </div>
                    <Progress value={60} />
                </div>

                <div>
                    <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider font-semibold">Activity</p>
                    <div className="flex justify-between">
                        {days.map((day, i) => (
                            <div key={i} className="flex flex-col items-center space-y-2">
                                <div
                                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${activity[i]
                                        ? 'bg-indigo-600 text-white'
                                        : 'bg-gray-100 text-gray-400'
                                        }`}
                                >
                                    {day}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default WeeklyGoals;
