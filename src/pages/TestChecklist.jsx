import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertOctagon, RotateCcw, Lock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';

const TestChecklist = () => {
    const [checklist, setChecklist] = useState({});

    // Initialize from LocalStorage
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('prp_test_checklist') || '{}');
        setChecklist(saved);
    }, []);

    // Persist to LocalStorage
    const handleToggle = (id) => {
        const updated = { ...checklist, [id]: !checklist[id] };
        setChecklist(updated);
        localStorage.setItem('prp_test_checklist', JSON.stringify(updated));
    };

    const handleReset = () => {
        if (window.confirm("Are you sure you want to reset the checklist?")) {
            setChecklist({});
            localStorage.setItem('prp_test_checklist', JSON.stringify({}));
        }
    };

    const tests = [
        { id: 't1', label: 'JD required validation works', hint: 'Try submitting empty JD.' },
        { id: 't2', label: 'Short JD warning shows for <200 chars', hint: 'Type a short sentence.' },
        { id: 't3', label: 'Skills extraction groups correctly', hint: 'Check if React goes to Web, Java to Languages.' },
        { id: 't4', label: 'Round mapping changes based on company + skills', hint: 'Compare Enterprise vs Startup rounds.' },
        { id: 't5', label: 'Score calculation is deterministic', hint: 'Same input = Same score every time.' },
        { id: 't6', label: 'Skill toggles update score live', hint: 'Click skill tags and watch score change.' },
        { id: 't7', label: 'Changes persist after refresh', hint: 'Reload page after toggling skills.' },
        { id: 't8', label: 'History saves and loads correctly', hint: 'Check Dashboard history list.' },
        { id: 't9', label: 'Export buttons copy the correct content', hint: 'Click Copy buttons and paste to check.' },
        { id: 't10', label: 'No console errors on core pages', hint: 'Open F12 Console and navigate around.' }
    ];

    const passedCount = tests.filter(t => checklist[t.id]).length;
    const allPassed = passedCount === 10;

    return (
        <div className="max-w-3xl mx-auto p-8 space-y-6">
            <div className={`p-6 rounded-xl border-l-4 shadow-sm flex items-center justify-between ${allPassed ? 'bg-green-50 border-green-500' : 'bg-amber-50 border-amber-500'}`}>
                <div>
                    <h1 className={`text-2xl font-bold ${allPassed ? 'text-green-800' : 'text-amber-800'}`}>
                        {allPassed ? 'Ready to Ship! 🚀' : 'Testing in Progress 🚧'}
                    </h1>
                    <p className={`mt-1 font-medium ${allPassed ? 'text-green-700' : 'text-amber-700'}`}>
                        {allPassed ? 'All systems go. You can proceed to shipping.' : `Fix issues before shipping. (${passedCount}/10 Passed)`}
                    </p>
                </div>
                <div className="text-4xl font-black opacity-20">
                    {passedCount}/10
                </div>
            </div>

            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-indigo-600" /> Pre-Flight Checklist
                    </CardTitle>
                    <button
                        onClick={handleReset}
                        className="text-xs text-gray-500 hover:text-red-600 flex items-center transition"
                    >
                        <RotateCcw className="w-3 h-3 mr-1" /> Reset Checklist
                    </button>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {tests.map((test) => (
                            <div
                                key={test.id}
                                className={`flex items-start p-3 rounded-lg border transition-all ${checklist[test.id] ? 'bg-green-50 border-green-200' : 'hover:bg-gray-50 border-gray-100'}`}
                            >
                                <input
                                    type="checkbox"
                                    id={test.id}
                                    checked={!!checklist[test.id]}
                                    onChange={() => handleToggle(test.id)}
                                    className="mt-1 w-5 h-5 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500 cursor-pointer"
                                />
                                <label htmlFor={test.id} className="ml-3 cursor-pointer flex-1">
                                    <span className={`block font-medium ${checklist[test.id] ? 'text-gray-900 line-through opacity-70' : 'text-gray-900'}`}>
                                        {test.label}
                                    </span>
                                    <span className="text-sm text-gray-500 block mt-0.5">
                                        Hint: {test.hint}
                                    </span>
                                </label>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                {allPassed ? (
                    <a href="/prp/08-ship" className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold shadow-lg hover:bg-green-700 transition flex items-center">
                        Proceed to Ship <CheckCircle className="ml-2 w-5 h-5" />
                    </a>
                ) : (
                    <button disabled className="bg-gray-300 text-gray-500 px-6 py-3 rounded-lg font-bold flex items-center cursor-not-allowed">
                        <Lock className="mr-2 w-5 h-5" /> Locked: Complete all tests
                    </button>
                )}
            </div>
        </div>
    );
};

export default TestChecklist;
