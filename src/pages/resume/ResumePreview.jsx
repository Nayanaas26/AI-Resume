import React from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { Link } from 'react-router-dom';

const ResumePreview = () => {
    // Mock data for preview if no local storage implementation yet
    const resumeData = {
        fullName: 'Alex Morgan',
        role: 'Senior Full Stack Developer',
        email: 'alex.morgan@example.com',
        phone: '+1 (555) 123-4567',
        location: 'San Francisco, CA',
        summary: 'Senior Full Stack Developer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and AI integration.',
        experience: [
            {
                company: 'TechNova',
                role: 'Senior Developer',
                duration: '2021 - Present',
                description: 'Led a team of 5 developers to rebuild the core platform using React and Node.js. Improved performance by 40%.',
            },
            {
                company: 'StartUp Inc',
                role: 'Frontend Developer',
                duration: '2018 - 2021',
                description: 'Developed responsive UI components and implemented a new design system.',
            },
        ],
        education: [
            {
                school: 'University of California, Berkeley',
                degree: 'B.S. Computer Science',
                year: '2018',
            },
        ],
    };

    return (
        <div className="min-h-screen bg-[#525659] font-sans">
            {/* Toolbar */}
            <div className="h-16 bg-[#333] flex items-center justify-between px-6 shadow-md text-white">
                <div className="flex items-center gap-4">
                    <Link to="/" className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <span className="font-medium">Resume Preview</span>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => window.print()}
                        className="px-4 py-2 bg-[#8B0000] text-white rounded-md text-sm font-medium hover:bg-[#660000] flex items-center gap-2 transition-colors"
                    >
                        <Printer className="w-4 h-4" /> Print / Export PDF
                    </button>
                </div>
            </div>

            {/* Document Viewer */}
            <div className="flex justify-center p-12 overflow-auto">
                <div id="resume-preview-container" className="bg-white w-[210mm] min-h-[297mm] shadow-2xl p-[20mm] text-gray-900">

                    {/* Header */}
                    <div className="border-b-2 border-gray-900 pb-6 mb-8">
                        <h1 className="text-4xl font-bold uppercase tracking-wider mb-2">{resumeData.fullName}</h1>
                        <p className="text-lg text-[#8B0000] font-medium tracking-wide mb-3">{resumeData.role}</p>
                        <div className="text-sm text-gray-600 flex gap-4">
                            <span>{resumeData.email}</span>
                            <span>{resumeData.phone}</span>
                            <span>{resumeData.location}</span>
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="mb-8">
                        <h2 className="text-md font-bold uppercase tracking-widest text-gray-500 mb-3 border-b border-gray-100 pb-1">Professional Profile</h2>
                        <p className="text-gray-700 leading-relaxed">{resumeData.summary}</p>
                    </div>

                    {/* Experience */}
                    <div className="mb-8">
                        <h2 className="text-md font-bold uppercase tracking-widest text-gray-500 mb-4 border-b border-gray-100 pb-1">Experience</h2>
                        <div className="space-y-6">
                            {resumeData.experience.map((exp, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-lg">{exp.role}</h3>
                                        <span className="text-sm font-medium text-gray-500">{exp.duration}</span>
                                    </div>
                                    <div className="text-[#8B0000] font-medium mb-2">{exp.company}</div>
                                    <p className="text-gray-700 leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Education */}
                    <div>
                        <h2 className="text-md font-bold uppercase tracking-widest text-gray-500 mb-4 border-b border-gray-100 pb-1">Education</h2>
                        <div className="space-y-4">
                            {resumeData.education.map((edu, index) => (
                                <div key={index}>
                                    <div className="flex justify-between items-baseline mb-1">
                                        <h3 className="font-bold text-gray-900 text-lg">{edu.school}</h3>
                                        <span className="text-sm font-medium text-gray-500">{edu.year}</span>
                                    </div>
                                    <p className="text-gray-700">{edu.degree}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ResumePreview;
