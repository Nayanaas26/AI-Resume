import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';

import { ChevronRight, CheckCircle, Circle, Layout, Copy, Check, Home, ExternalLink } from 'lucide-react';
import { RB_STEPS } from '../data/rbSteps';

const RbLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();

    // State to hold the prompt content lifted from the child page
    const [promptContent, setPromptContent] = useState('');
    const [stepStatus, setStepStatus] = useState('pending'); // pending, completed, error
    const [artifactProvided, setArtifactProvided] = useState(false); // New: Track if artifact input is filled

    // Identify current step
    const currentStepIndex = RB_STEPS.findIndex(step => location.pathname.includes(step.id));
    const currentStep = RB_STEPS[currentStepIndex];

    // Derived state
    const progress = Math.round(((currentStepIndex + 1) / RB_STEPS.length) * 100);

    // Reset state on route change
    useEffect(() => {
        setStepStatus('pending');
        setArtifactProvided(false); // Reset artifact status


        // Load saved status if any (mock for now)
        const savedStatus = localStorage.getItem(`rb_${currentStep?.id}_status`);
        if (savedStatus) setStepStatus(savedStatus);
    }, [location.pathname, currentStep?.id]);

    const handleStatusChange = (status) => {
        if (status === 'completed' && !artifactProvided) {
            alert("Please provide the required artifact / notes for this step before marking it as complete.");
            return;
        }

        setStepStatus(status);
        if (currentStep) {
            localStorage.setItem(`rb_${currentStep.id}_status`, status);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50 font-sans">
            {/* Top Bar */}
            <header className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-20">
                <div className="flex items-center gap-4">
                    <Link to="/" className="text-gray-500 hover:text-[#8B0000] transition-colors" title="Back to Home">
                        <Home className="h-5 w-5" />
                    </Link>
                    <div className="h-4 w-px bg-gray-300"></div>
                    <h1 className="text-sm font-bold text-gray-900 tracking-tight">AI Resume Builder</h1>
                    <Link to="/builder" target="_blank" className="px-3 py-1 rounded-full bg-[#8B0000] text-white text-xs font-medium hover:bg-[#660000] transition-colors shadow-sm flex items-center gap-1">
                        Open Builder <ExternalLink className="w-3 h-3" />
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    {currentStep && (
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="font-medium text-gray-900">Step {currentStepIndex + 1}</span>
                            <span className="text-gray-400">of</span>
                            <span>{RB_STEPS.length}</span>
                        </div>
                    )}
                    <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#8B0000] transition-all duration-500 ease-out"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>
            </header>

            {/* Main Workspace */}
            <div className="flex-1 overflow-hidden h-[calc(100vh-3.5rem)] bg-[#F7F6F3]">
                <main className="h-full overflow-y-auto">
                    <div className="max-w-5xl mx-auto p-8 pb-32">
                        {/* Context Header */}
                        {currentStep && (
                            <div className="mb-8 flex items-start justify-between">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">{currentStep.label}</h2>
                                    <p className="text-gray-500 mt-1">Follow the instructions to complete this step.</p>
                                </div>
                                <button
                                    onClick={() => navigator.clipboard.writeText(promptContent)}
                                    className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#8B0000] bg-[#8B0000]/5 hover:bg-[#8B0000]/10 rounded border border-[#8B0000]/20 transition-colors"
                                >
                                    <Copy className="w-3 h-3" />
                                    Copy Prompt
                                </button>
                            </div>
                        )}

                        <Outlet context={{ setPromptContent, stepStatus, setArtifactProvided }} />
                    </div>
                </main>
            </div>

            {/* Proof Footer */}
            <footer className="h-14 bg-white border-t border-gray-200 flex items-center justify-between px-6 fixed bottom-0 left-0 right-0 z-20">
                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2 text-gray-500">
                        <div className={`h-2 w-2 rounded-full ${stepStatus === 'completed' ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                        Status: <span className="font-medium">{stepStatus === 'completed' ? 'Completed' : 'Pending'}</span>
                    </div>

                    <button
                        onClick={() => handleStatusChange(stepStatus === 'completed' ? 'pending' : 'completed')}
                        className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded border transition-colors ${stepStatus === 'completed'
                            ? 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                            : !artifactProvided
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200'
                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                            }`}
                        title={!artifactProvided && stepStatus !== 'completed' ? "Please enter artifacts first" : ""}
                    >
                        {stepStatus === 'completed' ? <Check className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
                        {stepStatus === 'completed' ? 'Mark Pending' : 'Mark Completed'}
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <Link
                        to="/rb/proof"
                        className="px-4 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded-md transition-colors"
                    >
                        View Proof
                    </Link>
                    <button
                        onClick={() => {
                            if (currentStepIndex < RB_STEPS.length - 1) {
                                navigate(RB_STEPS[currentStepIndex + 1].path);
                            } else {
                                navigate('/rb/proof');
                            }
                        }}
                        disabled={stepStatus !== 'completed'}
                        className={`flex items-center gap-1 px-4 py-1.5 text-sm font-medium rounded-md transition-all ${stepStatus === 'completed'
                            ? 'bg-[#8B0000] text-white hover:bg-[#600000] shadow-sm'
                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        Next Step <ChevronRight className="h-4 w-4" />
                    </button>

                </div>
            </footer>
        </div>
    );
};

export default RbLayout;
