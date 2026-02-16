import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Progress } from '../ui/progress';
import { ArrowRight, Code } from 'lucide-react';

const ContinuePractice = () => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Continue Practice</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-start space-x-4">
                    <div className="p-3 bg-indigo-50 rounded-lg">
                        <Code className="w-6 h-6 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                        <h4 className="font-semibold text-gray-900">Dynamic Programming</h4>
                        <p className="text-sm text-gray-500 mb-3">Topic: Optimization</p>
                        <div className="space-y-2">
                            <div className="flex justify-between text-xs text-gray-600">
                                <span>Progress</span>
                                <span>3/10 Completed</span>
                            </div>
                            <Progress value={30} />
                        </div>
                        <button className="mt-4 w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition">
                            Continue <ArrowRight className="ml-2 w-4 h-4" />
                        </button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default ContinuePractice;
