import React, { useState, useEffect } from 'react';
import { CheckCircle, AlertOctagon, Link2, Copy, Rocket, ArrowRight, ShieldCheck, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Link } from 'react-router-dom';

const ProofPage = () => {
    const [checklistPassed, setChecklistPassed] = useState(false);
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deployed: ''
    });
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        // Check Prereqs
        const checklist = JSON.parse(localStorage.getItem('prp_test_checklist') || '{}');
        const count = Object.values(checklist).filter(Boolean).length;
        setChecklistPassed(count === 10);

        // Load existing links
        const savedLinks = JSON.parse(localStorage.getItem('prp_final_submission') || '{}');
        if (savedLinks.lovable) setLinks(savedLinks);
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        const newLinks = { ...links, [name]: value };
        setLinks(newLinks);
        localStorage.setItem('prp_final_submission', JSON.stringify(newLinks));
    };

    const isValidUrl = (url) => {
        try { return new URL(url).protocol.startsWith('http'); } catch { return false; }
    };

    const allValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deployed);
    const canShip = checklistPassed && allValid;

    const generateSubmissionText = () => {
        return `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovable}
GitHub Repository: ${links.github}
Live Deployment: ${links.deployed}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generateSubmissionText());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const milestones = [
        { name: 'Project Setup & Routing', status: 'done' },
        { name: 'Dashboard Layout', status: 'done' },
        { name: 'Job Analysis Engine', status: 'done' },
        { name: 'Results & Visualizations', status: 'done' },
        { name: 'History & Persistence', status: 'done' },
        { name: 'Hardening & Fallbacks', status: 'done' },
        { name: 'Verification Checklist', status: checklistPassed ? 'done' : 'pending' },
        { name: 'Final Proof & Links', status: allValid ? 'done' : 'pending' },
    ];

    return (
        <div className="max-w-4xl mx-auto p-8 space-y-8">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center justify-center gap-3">
                    <ShieldCheck className="w-8 h-8 text-indigo-600" /> Proof of Work
                </h1>
                <p className="text-gray-500 mt-2">Validate your build to unlock shipping status.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Milestones Column */}
                <Card>
                    <CardHeader>
                        <CardTitle>Milestone Tracker</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {milestones.map((m, i) => (
                                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                                    <span className="font-medium text-gray-700">{i + 1}. {m.name}</span>
                                    {m.status === 'done' ? (
                                        <span className="text-xs font-bold bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" /> Done
                                        </span>
                                    ) : (
                                        <span className="text-xs font-bold bg-amber-100 text-amber-700 px-2 py-1 rounded-full flex items-center gap-1">
                                            <AlertOctagon className="w-3 h-3" /> Pending
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Artifacts Column */}
                <div className="space-y-6">
                    <Card className={!checklistPassed ? 'opacity-50 pointer-events-none' : ''}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Link2 className="w-5 h-5 text-indigo-600" /> Project Artifacts
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {!checklistPassed && (
                                <div className="bg-amber-50 text-amber-800 p-3 rounded-md text-sm mb-4 border border-amber-200">
                                    ⚠️ Complete <Link to="/prp/07-test" className="underline font-bold">Checklist</Link> first.
                                </div>
                            )}

                            {[
                                { id: 'lovable', label: 'Lovable Project Link' },
                                { id: 'github', label: 'GitHub Repository' },
                                { id: 'deployed', label: 'Deployed URL' },
                            ].map((field) => (
                                <div key={field.id} className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">{field.label} <span className="text-red-500">*</span></label>
                                    <input
                                        type="url"
                                        name={field.id}
                                        value={links[field.id]}
                                        onChange={handleChange}
                                        placeholder="https://..."
                                        className={`w-full p-2 border rounded-md focus:ring-2 focus:ring-indigo-500 ${links[field.id] && !isValidUrl(links[field.id]) ? 'border-red-300 bg-red-50' : 'border-gray-300'}`}
                                    />
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <button
                        onClick={handleCopy}
                        disabled={!allValid}
                        className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${allValid
                            ? 'bg-gradient-to-r from-gray-800 to-black text-white hover:scale-[1.02]'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
                    >
                        {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                        {copied ? 'Copied to Clipboard!' : 'Copy Final Submission'}
                    </button>

                    {allValid && checklistPassed && (
                        <div className="bg-green-50 border border-green-200 p-4 rounded-xl text-center animate-pulse">
                            <p className="text-green-800 font-bold mb-2">🎉 All Systems Go!</p>
                            <Link to="/prp/08-ship" className="inline-flex items-center text-green-700 hover:text-green-900 font-bold underline">
                                Go to Ship Status <ArrowRight className="w-4 h-4 ml-1" />
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProofPage;
