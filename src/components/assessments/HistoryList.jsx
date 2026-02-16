import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Clock, ChevronRight, BarChart2 } from 'lucide-react';

const HistoryList = ({ history, onView, onNew }) => {
    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Assessment History</CardTitle>
                <button
                    onClick={onNew}
                    className="text-sm bg-indigo-600 text-white px-3 py-2 rounded-md hover:bg-indigo-700 transition"
                >
                    + New Assessment
                </button>
            </CardHeader>
            <CardContent>
                {history.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                        <p>No assessments yet.</p>
                        <p className="text-sm mt-1">Analyze a Job Description to get started.</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {history.map((item) => {
                            // Corruption Check
                            if (!item || !item.id) return null; // Skip invalid entries
                            const displayScore = item.finalScore !== undefined ? item.finalScore : (item.score || 0);

                            return (
                                <div
                                    key={item.id}
                                    onClick={() => onView(item)}
                                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 cursor-pointer transition group"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 bg-indigo-50 rounded-full text-indigo-600">
                                            <BarChart2 className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold text-gray-900">{item.role || 'Unknown Role'}</h4>
                                            <p className="text-sm text-gray-500 flex items-center gap-2">
                                                {item.company || 'Unknown Company'} • <Clock className="w-3 h-3" /> {new Date(item.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="text-right">
                                            <div className="text-xs text-gray-400 uppercase font-semibold">Score</div>
                                            <div className="font-bold text-indigo-600 text-lg">{displayScore}/100</div>
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </CardContent>
        </Card>
    );
};

export default HistoryList;
