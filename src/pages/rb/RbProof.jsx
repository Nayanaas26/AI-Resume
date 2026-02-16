import React, { useState, useEffect } from 'react';
import { Copy, CheckCircle, ExternalLink, Github, Globe, ShieldCheck, AlertCircle } from 'lucide-react';
import { RB_STEPS } from '../../data/rbSteps';

const RbProof = () => {
    const [projectLinks, setProjectLinks] = useState({
        lovable: '',
        github: '',
        deploy: ''
    });
    const [copied, setCopied] = useState(false);
    const [statusMap, setStatusMap] = useState({});
    const [checklistComplete, setChecklistComplete] = useState(false);

    // Load Data
    useEffect(() => {
        // 1. Load Links
        const savedLinks = localStorage.getItem('rb_proof_links');
        if (savedLinks) {
            setProjectLinks(JSON.parse(savedLinks));
        }

        // 2. Load Step Status
        const newStatusMap = {};
        RB_STEPS.forEach(step => {
            newStatusMap[step.id] = localStorage.getItem(`rb_${step.id}_status`) || 'pending';
        });
        setStatusMap(newStatusMap);

        // 3. Load Checklist Status (Calculated)
        const checklist = JSON.parse(localStorage.getItem('rb_test_checklist') || '{}');
        // We know there are 10 items in RB_TEST
        const passedCount = Object.values(checklist).filter(v => v).length;
        setChecklistComplete(passedCount === 10);

    }, []);

    const handleLinkChange = (key, value) => {
        const newLinks = { ...projectLinks, [key]: value };
        setProjectLinks(newLinks);
        localStorage.setItem('rb_proof_links', JSON.stringify(newLinks));
    };

    const handleCopySubmission = () => {
        const submission = `
AI Resume Builder — Final Submission

Lovable Project: ${projectLinks.lovable}
GitHub Repository: ${projectLinks.github}
Live Deployment: ${projectLinks.deploy}

Core Capabilities:
- Structured resume builder (JSON-based state)
- Deterministic ATS scoring (100-point system)
- Visual Template switching (Classic/Modern/Minimal)
- PDF export with clean formatting
- Persistence + validation checklist
        `.trim();

        navigator.clipboard.writeText(submission);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Validation Logic
    const stepsCompleted = RB_STEPS.every(s => statusMap[s.id] === 'completed');

    // Strict URL Validation
    const isValidUrl = (string) => {
        try {
            new URL(string);
            return string.startsWith('http');
        } catch (_) {
            return false;
        }
    };
    const linksProvided = Object.values(projectLinks).every(l => isValidUrl(l));

    const isShipped = stepsCompleted && checklistComplete && linksProvided;

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">

            {/* 1. Header & Status Banner */}
            <div className={`rounded-xl shadow-sm border overflow-hidden transition-all duration-500 ${isShipped ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}>
                <div className="p-8 text-center space-y-4">
                    <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center transform transition-transform duration-700 ${isShipped ? 'bg-green-100 rotate-0 scale-110' : 'bg-gray-100 rotate-12'}`}>
                        {isShipped ? <ShieldCheck className="w-8 h-8 text-green-600" /> : <AlertCircle className="w-8 h-8 text-gray-400" />}
                    </div>

                    <div>
                        <h1 className={`text-2xl font-bold ${isShipped ? 'text-green-900' : 'text-gray-900'}`}>
                            {isShipped ? 'Project 3 Shipped Successfully.' : 'Proof of Work Integration'}
                        </h1>
                        <p className={`mt-2 ${isShipped ? 'text-green-700 font-medium' : 'text-gray-500'}`}>
                            {isShipped
                                ? 'All systems operational. Ready for final submission.'
                                : 'Complete all steps and tests to ship this project.'}
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
                {/* 2. Step Overview */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                    <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-[#8B0000]" />
                        Completion Status
                    </h3>

                    <div className="space-y-4">
                        {/* 8 Development Steps */}
                        <div className="space-y-2">
                            {RB_STEPS.map((step, index) => (
                                <div key={step.id} className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${statusMap[step.id] === 'completed' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>
                                            {index + 1}
                                        </div>
                                        <span className={`text-sm font-medium ${statusMap[step.id] === 'completed' ? 'text-gray-900' : 'text-gray-500'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                    {statusMap[step.id] === 'completed' && <CheckCircle className="w-4 h-4 text-green-500" />}
                                </div>
                            ))}
                        </div>

                        {/* Test Checklist Status */}
                        <div className={`flex items-center justify-between p-3 rounded-lg border ${checklistComplete ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}>
                            <div className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${checklistComplete ? 'bg-green-200 text-green-800' : 'bg-amber-200 text-amber-800'}`}>
                                    T
                                </div>
                                <span className={`text-sm font-medium ${checklistComplete ? 'text-green-900' : 'text-amber-900'}`}>
                                    10-Point Test Checklist
                                </span>
                            </div>
                            {checklistComplete ? <CheckCircle className="w-4 h-4 text-green-600" /> : <span className="text-xs font-bold text-amber-600">Pending</span>}
                        </div>
                    </div>
                </div>

                {/* 3. Artifact Input */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col h-full">
                    <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <Globe className="w-5 h-5 text-[#8B0000]" />
                        Deployment Artifacts
                    </h3>

                    <div className="space-y-5 flex-1">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Lovable Project Link</label>
                            <div className="relative">
                                <ExternalLink className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={projectLinks.lovable}
                                    onChange={(e) => handleLinkChange('lovable', e.target.value)}
                                    placeholder="https://lovable.dev/..."
                                    className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B0000] focus:border-[#8B0000] outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">GitHub Repository</label>
                            <div className="relative">
                                <Github className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={projectLinks.github}
                                    onChange={(e) => handleLinkChange('github', e.target.value)}
                                    placeholder="https://github.com/..."
                                    className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B0000] focus:border-[#8B0000] outline-none transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Deployed URL</label>
                            <div className="relative">
                                <Globe className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                                <input
                                    type="text"
                                    value={projectLinks.deploy}
                                    onChange={(e) => handleLinkChange('deploy', e.target.value)}
                                    placeholder="https://..."
                                    className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B0000] focus:border-[#8B0000] outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <button
                            onClick={handleCopySubmission}
                            disabled={!isShipped}
                            className={`w-full py-3 px-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-md ${isShipped
                                ? 'bg-[#8B0000] text-white hover:bg-[#660000] hover:shadow-lg transform hover:-translate-y-0.5'
                                : 'bg-gray-100 text-gray-400 cursor-not-allowed shadow-none'
                                }`}
                        >
                            {copied ? <CheckCircle className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                            {copied ? 'Copied to Clipboard' : 'Copy Final Submission'}
                        </button>

                        {!isShipped && (
                            <div className="mt-3 bg-amber-50 text-amber-800 text-xs px-3 py-2 rounded border border-amber-200 text-center">
                                To enable submission: Complete all 8 steps, pass all 10 tests, and provide all 3 links.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RbProof;
