import React from 'react';

export const Dashboard = () => (
    <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, Nayan!</h1>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {/* Functionality placeholder cards */}
            {['Daily Streak', 'Problems Solved', 'Mock Rating'].map((item) => (
                <div key={item} className="bg-white overflow-hidden shadow rounded-lg">
                    <div className="p-5">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 bg-indigo-500 rounded-md p-3">
                                {/* Icon placeholder */}
                                <div className="h-6 w-6 text-white" />
                            </div>
                            <div className="ml-5 w-0 flex-1">
                                <dl>
                                    <dt className="text-sm font-medium text-gray-500 truncate">{item}</dt>
                                    <dd className="text-lg font-medium text-gray-900">Coming Soon</dd>
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export const Practice = () => (
    <div className="bg-white shadow sm:rounded-lg">
        <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">Practice Problems</h3>
            <div className="mt-2 max-w-xl text-sm text-gray-500">
                <p>Start solving curated problems to improve your coding skills.</p>
            </div>
            <div className="mt-5">
                <button type="button" className="inline-flex items-center justify-center px-4 py-2 border border-transparent font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 sm:text-sm">
                    Start Practice
                </button>
            </div>
        </div>
    </div>
);

import { useState, useEffect } from 'react';
import AnalysisForm from '../components/assessments/AnalysisForm';
import AnalysisResult from '../components/assessments/AnalysisResult';
import HistoryList from '../components/assessments/HistoryList';
import { analyzeJD, saveAnalysis, getHistory, updateAnalysisEntry } from '../utils/jobAnalysis';

export const Assessments = () => {
    const [view, setView] = useState('history'); // history, new, result
    const [history, setHistory] = useState([]);
    const [currentResult, setCurrentResult] = useState(null);

    useEffect(() => {
        setHistory(getHistory());
    }, []);

    const handleAnalyze = (formData) => {
        const result = analyzeJD(formData.jdText, formData.company, formData.role);
        saveAnalysis(result);
        setHistory(getHistory());
        setCurrentResult(result);
        setView('result');
    };

    const handleUpdate = (updatedResult) => {
        updateAnalysisEntry(updatedResult);
        setCurrentResult(updatedResult);
        setHistory(getHistory());
    };

    const handleViewHistory = (result) => {
        setCurrentResult(result);
        setView('result');
    };

    return (
        <div className="max-w-5xl mx-auto py-6">
            {view === 'history' && (
                <HistoryList
                    history={history}
                    onNew={() => setView('new')}
                    onView={handleViewHistory}
                />
            )}

            {view === 'new' && (
                <>
                    <button
                        onClick={() => setView('history')}
                        className="mb-4 text-sm text-gray-500 hover:text-gray-900"
                    >
                        &larr; Back to History
                    </button>
                    <AnalysisForm onAnalyze={handleAnalyze} />
                </>
            )}

            {view === 'result' && (
                <AnalysisResult
                    result={currentResult}
                    onBack={() => setView('history')}
                    onUpdate={handleUpdate}
                />
            )}
        </div>
    );
};

export const Resources = () => (
    <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-gray-900">Learning Resources</h2>
        <p className="mt-2 text-gray-500">Video tutorials and study materials will appear here.</p>
    </div>
);

export const Profile = () => (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900">User Profile</h3>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">Personal details and application status.</p>
        </div>
        <div className="border-t border-gray-200">
            <dl>
                <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-sm font-medium text-gray-500">Full name</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">Nayan Patel</dd>
                </div>
                <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                    <dt className="text-sm font-medium text-gray-500">Email address</dt>
                    <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">nayan@example.com</dd>
                </div>
            </dl>
        </div>
    </div>
);
