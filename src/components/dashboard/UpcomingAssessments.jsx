import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Calendar, Clock, Video } from 'lucide-react';

const UpcomingAssessments = () => {
    const assessments = [
        {
            title: 'DSA Mock Test',
            time: 'Tomorrow, 10:00 AM',
            type: 'Technical',
            icon: Calendar,
            color: 'bg-blue-50 text-blue-600'
        },
        {
            title: 'System Design Review',
            time: 'Wed, 2:00 PM',
            type: 'Review',
            icon: Video,
            color: 'bg-purple-50 text-purple-600'
        },
        {
            title: 'HR Interview Prep',
            time: 'Friday, 11:00 AM',
            type: 'Behavioral',
            icon: Clock,
            color: 'bg-green-50 text-green-600'
        }
    ];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Upcoming Assessments</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {assessments.map((item, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition">
                            <div className={`p-2 rounded-md ${item.color}`}>
                                <item.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h5 className="font-medium text-gray-900 text-sm">{item.title}</h5>
                                <p className="text-xs text-gray-500 mt-1">{item.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default UpcomingAssessments;
