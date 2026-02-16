import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { ArrowLeft, CheckCircle, HelpCircle, Calendar, Target, Download, Copy, Play } from 'lucide-react';
import { generateExportText } from '../../utils/jobAnalysis';

const AnalysisResult = ({ result, onBack, onUpdate }) => {
    if (!result) return null;

    // Graceful Handling for Old Schema vs New Schema
    const baseScore = result.baseScore !== undefined ? result.baseScore : (result.score || 0);
    const plan = result.plan7Days || result.plan || [];
    const roundMapping = result.roundMapping || result.roundFlow || [];

    // Local state for interactivity
    const [confidenceMap, setConfidenceMap] = useState(result.confidenceMap || result.skillConfidenceMap || {});
    const [dynamicScore, setDynamicScore] = useState(result.finalScore !== undefined ? result.finalScore : baseScore);
    const [copied, setCopied] = useState('');

    const { company, role, extractedSkills, checklist, questions } = result;

    // Recalculate score whenever confidence changes
    useEffect(() => {
        let newScore = baseScore;
        let knownCount = 0;
        let practiceCount = 0;

        Object.values(confidenceMap).forEach(status => {
            if (status === 'know') {
                newScore += 2;
                knownCount++;
            } else if (status === 'practice') {
                newScore -= 2;
                practiceCount++;
            }
        });

        // Clamp between 0 and 100
        newScore = Math.max(0, Math.min(100, newScore));
        setDynamicScore(newScore);

        // Persist changes
        if (onUpdate) {
            onUpdate({
                ...result,
                confidenceMap, // Keep legacy if needed or migrate
                skillConfidenceMap: confidenceMap, // New field
                finalScore: newScore,
                updatedAt: new Date().toISOString()
            });
        }
    }, [confidenceMap, baseScore, onUpdate, result]); // Added dependencies

    const toggleSkill = (skill) => {
        setConfidenceMap(prev => {
            const current = prev[skill];
            const next = current === 'know' ? 'practice' : 'know';
            return { ...prev, [skill]: next };
        });
    };

    const handleCopy = (text, label) => {
        navigator.clipboard.writeText(text);
        setCopied(label);
        setTimeout(() => setCopied(''), 2000);
    };

    const handleDownload = () => {
        const text = generateExportText({ ...result, score: dynamicScore, plan, checklist, questions });
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${company || 'Job'}-${role || 'Analysis'}-Plan.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    // Get top weak skills for "Action Next"
    const weakSkills = Object.keys(confidenceMap)
        .filter(skill => confidenceMap[skill] === 'practice')
        .slice(0, 3);

    // If no weak skills marked yet, take first 3 from extracted
    const displayWeakSkills = weakSkills.length > 0
        ? weakSkills
        : Object.values(extractedSkills).flat().slice(0, 3);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <button
                    onClick={onBack}
                    className="flex items-center text-gray-500 hover:text-gray-900 transition"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back to History
                </button>
                <div className="flex gap-2">
                    <button
                        onClick={handleDownload}
                        className="flex items-center text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-md transition"
                    >
                        <Download className="w-4 h-4 mr-2" /> Download Report
                    </button>
                </div>
            </div>

            {/* Header Score Card */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="md:col-span-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-none shadow-xl">
                    <CardContent className="flex flex-col justify-center h-full p-8">
                        <h2 className="text-xl font-medium opacity-90">{company}</h2>
                        <h1 className="text-3xl font-bold mt-1 mb-4">{role}</h1>

                        <div className="space-y-3">
                            <p className="text-sm opacity-80 font-medium">Click tags to toggle status:</p>
                            <div className="flex gap-2 flex-wrap">
                                {Object.entries(extractedSkills).map(([cat, skills]) => (
                                    skills.map(skill => {
                                        const status = confidenceMap[skill] || 'practice'; // Default to practice
                                        return (
                                            <button
                                                key={skill}
                                                onClick={() => toggleSkill(skill)}
                                                className={`px-3 py-1 rounded-full text-xs font-bold transition-all transform hover:scale-105 ${status === 'know'
                                                        ? 'bg-green-400 text-green-900 shadow-md ring-2 ring-green-300'
                                                        : 'bg-orange-400 text-orange-900 shadow-sm opacity-90 hover:opacity-100'
                                                    }`}
                                            >
                                                {skill} {status === 'know' ? '✓' : '?'}
                                            </button>
                                        );
                                    })
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="flex flex-col gap-4">
                    <Card className="flex-1 flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-green-400 to-indigo-500"></div>
                        <CardHeader className="pb-0">
                            <CardTitle className="text-gray-500 text-sm uppercase tracking-wider">Live Readiness Score</CardTitle>
                        </CardHeader>
                        <CardContent className="text-center pt-2">
                            <div className={`text-6xl font-black transition-all duration-500 ${dynamicScore >= 75 ? 'text-green-600' : dynamicScore >= 50 ? 'text-indigo-600' : 'text-orange-500'}`}>
                                {dynamicScore}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Action Next Box */}
                    <Card className="bg-indigo-50 border-indigo-100">
                        <CardContent className="p-4 flex items-center justify-between">
                            <div>
                                <div className="text-xs font-bold text-indigo-800 uppercase mb-1">Focus Areas</div>
                                <div className="flex gap-1 mb-2">
                                    {displayWeakSkills.map(skill => (
                                        <span key={skill} className="text-xs px-2 py-0.5 bg-white text-indigo-700 rounded border border-indigo-100">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                                <div className="text-sm font-medium text-indigo-900 flex items-center">
                                    <span>Recommended: Start <strong>Day 1</strong> Plan</span>
                                </div>
                            </div>
                            <button className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 shadow-md transition">
                                <Play className="w-4 h-4" />
                            </button>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Company Intel & Rounds Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Company Intel */}
                {result.companyProfile && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Target className="w-5 h-5 text-indigo-600" /> Company Intelligence
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-500 uppercase">Type</p>
                                    <p className="font-bold text-gray-900">{result.companyProfile.type}</p>
                                </div>
                                <div className="p-3 bg-gray-50 rounded-lg">
                                    <p className="text-xs text-gray-500 uppercase">Est. Size</p>
                                    <p className="font-bold text-gray-900">{result.companyProfile.size}</p>
                                </div>
                            </div>
                            <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg">
                                <p className="text-xs text-indigo-600 uppercase font-bold">Hiring Focus</p>
                                <p className="text-indigo-900 font-medium mt-1">{result.companyProfile.focus}</p>
                            </div>
                            <p className="text-xs text-gray-400 italic">
                                * Demo Mode: Company intel generated heuristically.
                            </p>
                        </CardContent>
                    </Card>
                )}

                {/* Round Mapping */}
                {roundMapping.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Target className="w-5 h-5 text-pink-600" /> Hiring Workflow
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative pl-4 border-l-2 border-gray-100 space-y-6">
                                {roundMapping.map((round, idx) => (
                                    <div key={idx} className="relative">
                                        <div className="absolute -left-[21px] top-1 w-3 h-3 rounded-full bg-pink-500 border-2 border-white ring-4 ring-pink-50"></div>
                                        <h4 className="text-sm font-bold text-gray-900">{round.name}</h4>
                                        <p className="text-sm text-gray-600">{round.desc}</p>
                                        <p className="text-xs text-pink-600 mt-1 italic">Why: {round.note}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* 7-Day Plan */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-indigo-600" /> 7-Day Plan
                        </CardTitle>
                        <button
                            onClick={() => handleCopy(plan.map(d => `[${d.day}] ${d.focus}\n${d.tasks.map(t => ` - ${t}`).join('\n')}`).join('\n\n'), 'plan')}
                            className="text-xs text-gray-500 hover:text-indigo-600 flex items-center"
                        >
                            <Copy className="w-3 h-3 mr-1" /> {copied === 'plan' ? 'Copied!' : 'Copy'}
                        </button>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {plan.map((day, idx) => (
                                <div key={idx} className="border-l-2 border-indigo-100 pl-4 py-1 hover:border-indigo-400 transition-colors">
                                    <div className="text-xs font-bold text-indigo-600 uppercase tracking-wide">{day.day}</div>
                                    <div className="font-semibold text-gray-900">{day.focus}</div>
                                    <ul className="list-disc list-inside text-sm text-gray-600 mt-1 space-y-1">
                                        {day.tasks.map((t, i) => <li key={i}>{t}</li>)}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Checklist */}
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-600" /> Checklist
                        </CardTitle>
                        <button
                            onClick={() => handleCopy(Object.entries(checklist).map(([r, i]) => `${r}\n${i.map(x => ` [ ] ${x}`).join('\n')}`).join('\n\n'), 'checklist')}
                            className="text-xs text-gray-500 hover:text-indigo-600 flex items-center"
                        >
                            <Copy className="w-3 h-3 mr-1" /> {copied === 'checklist' ? 'Copied!' : 'Copy'}
                        </button>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-5 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                            {Object.entries(checklist).map(([round, items]) => (
                                <div key={round}>
                                    <h4 className="font-medium text-gray-900 mb-2 border-b pb-1 text-sm">{round}</h4>
                                    <ul className="space-y-2">
                                        {items.map((item, i) => (
                                            <li key={i} className="flex items-start text-sm text-gray-600 hover:bg-gray-50 p-1 rounded transition">
                                                <input type="checkbox" className="mt-1 mr-2 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
                                                <span className="cursor-default">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Questions */}
            <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                        <HelpCircle className="w-5 h-5 text-amber-500" /> Interview Questions
                    </CardTitle>
                    <button
                        onClick={() => handleCopy(questions.map((q, i) => `${i + 1}. ${q}`).join('\n'), 'questions')}
                        className="text-xs text-gray-500 hover:text-indigo-600 flex items-center"
                    >
                        <Copy className="w-3 h-3 mr-1" /> {copied === 'questions' ? 'Copied!' : 'Copy'}
                    </button>
                </CardHeader>
                <CardContent>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {questions.map((q, i) => (
                            <li key={i} className="bg-gray-50 border border-gray-100 p-3 rounded-lg text-sm text-gray-800 font-medium hover:shadow-sm transition">
                                <span className="text-gray-400 font-bold mr-2">{i + 1}.</span> {q}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
};

export default AnalysisResult;
