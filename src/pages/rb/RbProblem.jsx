import React from 'react';
import RbStepShell from '../../components/rb/RbStepShell';

const PROMPT = `Step 1: Define the Problem Statement for an AI Resume Builder.
Focus on:
- User pain points (formatting, keyword optimization, generic content).
- The solution: AI-driven, ATS-friendly, tailored resumes.
- Key personas: Job seekers, Recruiters.
Output a clear, concise Problem Statement and Value Proposition.`;

const RbProblem = () => {
    return (
        <RbStepShell stepId="01-problem" promptText={PROMPT}>
            <div className="space-y-6">
                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">The Problem</h2>
                    <p className="text-gray-700 leading-relaxed">
                        Job seekers often face rejection not because of a lack of skills, but due to poorly formatted resumes that fail Applicant Tracking Systems (ATS).
                        Creating a tailored resume for every job application is time-consuming, repetitive, and prone to errors.
                        Existing templates are often design-heavy but content-poor, leading to missed opportunities.
                    </p>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">The Solution</h2>
                    <p className="text-gray-700 leading-relaxed">
                        We are building an <strong>AI-Powered Resume Builder</strong> that intelligently generates, formats, and optimizes resumes based on a user's profile and a target job description.
                    </p>
                    <ul className="list-disc pl-5 mt-3 space-y-2 text-gray-700">
                        <li><strong>ATS Optimization:</strong> Automatically includes relevant keywords from the job description.</li>
                        <li><strong>Real-time Scoring:</strong> Gives users immediate feedback on resume strength.</li>
                        <li><strong>One-Click Tailoring:</strong> Generates a unique version of the resume for each application.</li>
                        <li><strong>Clean Export:</strong> Produces perfectly formatted PDFs that parse correctly.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Target Audience</h2>
                    <div className="grid md:grid-cols-2 gap-4">
                        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                            <h3 className="font-semibold text-indigo-900">Active Job Seekers</h3>
                            <p className="text-sm text-indigo-700 mt-1">People applying to 10+ jobs a week who need speed and quality.</p>
                        </div>
                        <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                            <h3 className="font-semibold text-indigo-900">Career Switchers</h3>
                            <p className="text-sm text-indigo-700 mt-1">Users who need help translating their past experience to a new domain.</p>
                        </div>
                    </div>
                </section>
                <section>
                    <div className="bg-white p-6 rounded-lg border-l-4 border-[#8B0000] shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-2">The Problem</h3>
                        <p className="text-gray-600">
                            Job seekers struggle with creating ATS-friendly resumes that pass automated screenings. Traditional builders are either too generic or too expensive.
                        </p>
                    </div>
                </section>
            </div>
        </RbStepShell>
    );
};

export default RbProblem;
