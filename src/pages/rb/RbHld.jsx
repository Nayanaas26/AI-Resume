import React from 'react';
import RbStepShell from '../../components/rb/RbStepShell';

const PROMPT = `Step 4: High Level Design (HLD).
Detail the major components:
1. User Authentication Flow.
2. Resume Data Collection (Forms).
3. AI Enhancement Engine.
4. Template Rendering Engine.
5. Export Module.
Output a component diagram and API contract draft.`;

const RbHld = () => {
    return (
        <RbStepShell stepId="04-hld" promptText={PROMPT}>
            <div className="space-y-8">
                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Core Components</h2>
                    <div className="space-y-4">
                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg">1</div>
                            <div>
                                <h3 className="font-bold text-gray-900">ResumeForm & Editor</h3>
                                <p className="text-gray-600 text-sm">The primary interface for data entry. Handles multi-step inputs for Personal Info, Experience, Education, and Skills. Includes real-time validation.</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg">2</div>
                            <div>
                                <h3 className="font-bold text-gray-900">AIGeneratorEngine</h3>
                                <p className="text-gray-600 text-sm">Abstracts the API calls. Handles prompting strategies (e.g., "Act as a Senior Recruiter") and response parsing (JSON extraction).</p>
                            </div>
                        </div>
                        <div className="flex gap-4 items-start">
                            <div className="w-12 h-12 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-lg">3</div>
                            <div>
                                <h3 className="font-bold text-gray-900">ResumePreview</h3>
                                <p className="text-gray-600 text-sm">A "What You See Is What You Get" (WYSIWYG) component that renders the resume state into a print-friendly DOM structure.</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">API Contracts (Draft)</h2>
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 font-mono text-xs">
                        <p className="text-gray-500 mb-2">// POST /api/generate-summary</p>
                        <pre className="text-gray-800">{`
{
  "jobDescription": "Senior React Developer...",
  "currentExperience": [
    { "role": "Frontend Dev", "company": "TechCorp", "points": [...] }
  ]
}
                        `}</pre>
                        <div className="my-2 border-t border-gray-200"></div>
                        <p className="text-gray-500 mb-2">// RESPONSE</p>
                        <pre className="text-green-700">{`
{
  "summary": "Results-oriented React Developer with 5+ years...",
  "optimizedSkills": ["React", "TypeScript", "Performance Tuning"]
}
                        `}</pre>
                    </div>
                </section>
            </div>
        </RbStepShell>
    );
};

export default RbHld;
