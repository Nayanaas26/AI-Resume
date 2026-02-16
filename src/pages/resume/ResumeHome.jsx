import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, CheckCircle, Layout } from 'lucide-react';

const ResumeHome = () => {
    return (
        <div className="min-h-screen bg-[#F7F6F3] font-sans text-gray-900">
            {/* Navigation */}
            <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
                <div className="flex items-center gap-2">
                    <div className="h-8 w-8 bg-[#8B0000] rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm">
                        K
                    </div>
                    <span className="font-bold text-xl tracking-tight">KodNest Resume</span>
                </div>
                <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                    <Link to="/builder" className="hover:text-[#8B0000] transition-colors">Builder</Link>
                    <Link to="/preview" className="hover:text-[#8B0000] transition-colors">Preview</Link>
                    <Link to="/proof" className="hover:text-[#8B0000] transition-colors">Proof</Link>
                </div>
                <Link
                    to="/builder"
                    className="px-5 py-2.5 bg-[#8B0000] text-white text-sm font-medium rounded-full hover:bg-[#660000] transition-all shadow-md hover:shadow-lg flex items-center gap-2"
                >
                    Start Building <ArrowRight className="w-4 h-4" />
                </Link>
            </nav>

            {/* Hero Section */}
            <main className="max-w-5xl mx-auto px-8 pt-20 pb-32 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8B0000]/5 text-[#8B0000] text-sm font-medium border border-[#8B0000]/20 mb-8">
                    <CheckCircle className="w-4 h-4" />
                    <span>Premium AI-Powered Builder</span>
                </div>

                <h1 className="text-5xl md:text-7xl font-serif font-medium text-gray-900 mb-8 tracking-tight leading-[1.1]">
                    Build a Resume <br />
                    <span className="text-[#8B0000]">That Gets Read.</span>
                </h1>

                <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12 leading-relaxed">
                    Create a professional, ATS-friendly resume in minutes with our clean,
                    distraction-free builder. Designed for impact, built for you.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link
                        to="/builder"
                        className="px-8 py-4 bg-[#8B0000] text-white text-lg font-medium rounded-full hover:bg-[#660000] transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 flex items-center gap-2 min-w-[200px] justify-center"
                    >
                        Start Building Now
                    </Link>
                    <Link
                        to="/preview"
                        className="px-8 py-4 bg-white text-gray-900 text-lg font-medium rounded-full hover:bg-gray-50 transition-all border border-gray-200 shadow-sm hover:shadow-md min-w-[200px] flex items-center justify-center gap-2"
                    >
                        <Layout className="w-5 h-5 text-gray-400" />
                        View Templates
                    </Link>
                </div>
            </main>

            {/* Feature Grid */}
            <section className="bg-white py-24 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid md:grid-cols-3 gap-12">
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-[#F7F6F3] rounded-2xl flex items-center justify-center text-[#8B0000]">
                                <FileText className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Clean Layouts</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Minimalist, professional designs that recruiters love. No clutter, just your achievements shining through.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-[#F7F6F3] rounded-2xl flex items-center justify-center text-[#8B0000]">
                                <CheckCircle className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">ATS Friendly</h3>
                            <p className="text-gray-600 leading-relaxed">
                                Optimized structure and formatting to ensure your resume parses correctly by Applicant Tracking Systems.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="w-12 h-12 bg-[#F7F6F3] rounded-2xl flex items-center justify-center text-[#8B0000]">
                                <Layout className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">Live Preview</h3>
                            <p className="text-gray-600 leading-relaxed">
                                See your changes in real-time. Edit adjacent to the preview and get instant feedback on your design.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ResumeHome;
