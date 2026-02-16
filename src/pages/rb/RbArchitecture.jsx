import React from 'react';
import RbStepShell from '../../components/rb/RbStepShell';

const PROMPT = `Step 3: Define the System Architecture for the AI Resume Builder.
Include:
- Frontend: React + Vite + Tailwind.
- Backend: Supabase (Auth, DB, Edge Functions).
- AI Service: OpenAI API / Anthropic for text generation.
- PDF Generation: html2pdf or react-pdf.
Output a Mermaid diagram code block and a text description of the data flow.`;

const RbArchitecture = () => {
    return (
        <RbStepShell stepId="03-architecture" promptText={PROMPT}>
            <div className="space-y-8">
                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Tech Stack Strategy</h2>
                    <p className="text-gray-700 mb-4">
                        The architecture prioritizes speed, type safety, and ease of deployment. We utilize a serverless approach to minimize maintenance overhead.
                    </p>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="border border-gray-200 p-4 rounded-lg">
                            <h3 className="font-semibold text-gray-900 border-b pb-2 mb-2">Frontend</h3>
                            <ul className="text-sm text-gray-600 space-y-2">
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-blue-500 rounded-full"></div>React 18+</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-purple-500 rounded-full"></div>Vite (Build Tool)</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-teal-500 rounded-full"></div>Tailwind CSS</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-orange-500 rounded-full"></div>Zustand (State)</li>
                            </ul>
                        </div>
                        <div className="border border-gray-200 p-4 rounded-lg">
                            <h3 className="font-semibold text-gray-900 border-b pb-2 mb-2">Backend & DB</h3>
                            <ul className="text-sm text-gray-600 space-y-2">
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full"></div>Supabase Auth</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-green-600 rounded-full"></div>PostgreSQL (via DB)</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-yellow-500 rounded-full"></div>Edge Functions</li>
                            </ul>
                        </div>
                        <div className="border border-gray-200 p-4 rounded-lg">
                            <h3 className="font-semibold text-gray-900 border-b pb-2 mb-2">AI & Services</h3>
                            <ul className="text-sm text-gray-600 space-y-2">
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-gray-800 rounded-full"></div>OpenAI API (GPT-4o)</li>
                                <li className="flex items-center gap-2"><div className="w-2 h-2 bg-red-500 rounded-full"></div>html2pdf.js</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Data Flow</h2>
                    <div className="bg-gray-900 rounded-lg p-6 font-mono text-sm text-gray-100 shadow-inner">
                        <pre>{`
Client (React)
    |
    |-- (1) User Input (Experience, Skills)
    |
    v
AI Service (Edge Function)
    |
    |-- (2) Prompt Construction + Context
    |-- (3) GPT-4 Call
    |
    v
Response Processing
    |-- (4) JSON Structured Resume Data
    |
    v
Client State (Zustand)
    |-- (5) Update UI Preview
    |
    v
Export (html2pdf)
    |-- (6) Generate PDF from DOM
                        `}</pre>
                    </div>
                </section>
            </div>
        </RbStepShell>
    );
};

export default RbArchitecture;
