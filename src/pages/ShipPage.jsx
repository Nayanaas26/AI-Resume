import React, { useState, useEffect } from 'react';
import { Lock, Rocket, AlertTriangle, ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const ShipPage = () => {
    const [status, setStatus] = useState('loading'); // loading, locked, proof_needed, shipped

    useEffect(() => {
        // 1. Check Checklist (10/10)
        const checklist = JSON.parse(localStorage.getItem('prp_test_checklist') || '{}');
        const passedCount = Object.values(checklist).filter(Boolean).length;

        if (passedCount < 10) {
            setStatus('locked');
            return;
        }

        // 2. Check Submission Links
        const links = JSON.parse(localStorage.getItem('prp_final_submission') || '{}');
        const hasLinks = links.lovable && links.github && links.deployed;

        if (!hasLinks) {
            setStatus('proof_needed');
            return;
        }

        // 3. All Good
        setStatus('shipped');
    }, []);

    if (status === 'locked') {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border-t-8 border-red-500">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Lock className="w-10 h-10 text-red-600" />
                    </div>
                    <h1 className="text-3xl font-black text-gray-900 mb-2">LOCKED</h1>
                    <p className="text-gray-600 mb-8">
                        You cannot ship this version until all 10 verification tests have passed.
                    </p>
                    <Link to="/prp/07-test" className="block w-full bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition">
                        Go to Checklist
                    </Link>
                </div>
            </div>
        );
    }

    if (status === 'proof_needed') {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border-t-8 border-amber-500">
                    <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <ExternalLink className="w-10 h-10 text-amber-600" />
                    </div>
                    <h1 className="text-3xl font-black text-gray-900 mb-2">ALMOST THERE</h1>
                    <p className="text-gray-600 mb-8">
                        Tests passed! Now provide your project artifacts (GitHub, Deployed Link) to finalize shipping.
                    </p>
                    <Link to="/prp/proof" className="block w-full bg-amber-600 text-white py-3 rounded-lg font-bold hover:bg-amber-700 transition">
                        Submit Proof
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-900 to-purple-900 flex flex-col items-center justify-center p-4 text-white">
            <div className="max-w-3xl w-full text-center space-y-8">
                <div className="animate-bounce mb-8">
                    <Rocket className="w-24 h-24 mx-auto text-yellow-400" />
                </div>

                <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4">
                    SHIPPED
                </h1>

                <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl">
                    <p className="text-2xl md:text-3xl font-light leading-relaxed text-indigo-100 italic">
                        "You built a real product.<br />
                        Not a tutorial. Not a clone.<br />
                        A structured tool that solves a real problem.<br /><br />
                        <span className="font-bold text-white not-italic">This is your proof of work.</span>"
                    </p>
                </div>

                <div className="bg-indigo-950/50 backdrop-blur-sm px-6 py-2 rounded-full border border-indigo-500/50 inline-block mt-4">
                    <code className="text-sm font-bold text-indigo-300 uppercase tracking-widest">
                        STATUS: PRODUCTION_READY
                    </code>
                </div>

                <div className="pt-12">
                    <Link to="/" className="text-indigo-300 hover:text-white flex items-center justify-center gap-2 transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Return to App
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ShipPage;
