import React from 'react';
import ReadinessChart from './ReadinessChart';
import SkillRadar from './SkillRadar';
import ContinuePractice from './ContinuePractice';
import WeeklyGoals from './WeeklyGoals';
import UpcomingAssessments from './UpcomingAssessments';

import { Link } from 'react-router-dom';
import { Rocket } from 'lucide-react';

const Dashboard = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <span className="text-sm text-gray-500">{new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <Link to="/prp/07-test" className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition shadow-sm font-medium">
                    <Rocket className="w-4 h-4" /> Ship Project
                </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - 2/3 width on large screens if possible, but simpler is equal width or custom */}
                {/* Actually, let's follow the requested 2-column grid. Maybe 2 columns where left is wider? 
            Or just a standard 2-column grid. Let's try to fit everything nicely.
            Requested: "2-column grid on desktop".
        */}

                {/* Left Column */}
                <div className="space-y-6 lg:col-span-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ReadinessChart />
                        <SkillRadar />
                    </div>
                    <ContinuePractice />
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <WeeklyGoals />
                    <UpcomingAssessments />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
