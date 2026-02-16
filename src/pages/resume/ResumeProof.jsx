import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResumeProof = () => {
    return (
        <div className="min-h-screen bg-[#F7F6F3] p-12 font-sans flex items-center justify-center">
            <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 text-center space-y-6">
                <div className="mx-auto w-16 h-16 bg-[#8B0000]/5 rounded-full flex items-center justify-center">
                    <ShieldCheck className="w-8 h-8 text-[#8B0000]" />
                </div>
                <div>
                    <h1 className="text-2xl font-serif font-bold text-gray-900">Proof of Completion</h1>
                    <p className="text-gray-500 mt-2">
                        You have successfully built the core structure of the AI Resume Builder using the KodNest Premium Design System.
                    </p>
                </div>

                <div className="border border-gray-100 rounded-lg p-4 bg-gray-50 text-left space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-green-500">✓</span> Premium Layout System
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-green-500">✓</span> Live Preview Split View
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-green-500">✓</span> Skeleton Routes Complete
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <span className="text-green-500">✓</span> Deep Red / Off-White Theme
                    </div>
                </div>

                <Link
                    to="/"
                    className="block w-full py-3 bg-[#8B0000] text-white font-medium rounded-lg hover:bg-[#660000] transition-colors"
                >
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default ResumeProof;
