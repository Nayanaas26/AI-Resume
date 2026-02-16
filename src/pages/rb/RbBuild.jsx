import React from 'react';
import RbStepShell from '../../components/rb/RbStepShell';

const PROMPT = `Step 6: Build Phase.
We are now entering the build phase.
Start by setting up the project structure in Lovable (or your preferred environment).
1. Initialize project.
2. Setup Supabase connection.
3. Implement Authentication.
4. Scaffold the 'Dashboard' and 'Editor' pages.
Output the initial file structure and key dependencies.`;

const RbBuild = () => {
    return (
        <RbStepShell stepId="06-build" promptText={PROMPT}>
            <div className="space-y-6">
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                    <p className="text-yellow-700 font-medium">
                        🚀 <strong>Action Required:</strong> This is the Implementation Phase.
                    </p>
                    <p className="text-yellow-600 text-sm mt-1">
                        Open your IDE (or Lovable) and start coding. Use the prompt on the right to scaffold your initial project structure.
                    </p>
                </div>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Implementation Checklist</h2>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                            <input type="checkbox" className="mt-1 h-4 w-4 text-indigo-600 rounded border-gray-300" />
                            <span className="text-gray-700"><strong>Project Init:</strong> Vite + React + Tailwind + Lucide.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <input type="checkbox" className="mt-1 h-4 w-4 text-indigo-600 rounded border-gray-300" />
                            <span className="text-gray-700"><strong>Supabase Setup:</strong> Create project, enable Auth, create 'resumes' table.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <input type="checkbox" className="mt-1 h-4 w-4 text-indigo-600 rounded border-gray-300" />
                            <span className="text-gray-700"><strong>Editor UI:</strong> Create the split-screen layout (Form vs Preview).</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <input type="checkbox" className="mt-1 h-4 w-4 text-indigo-600 rounded border-gray-300" />
                            <span className="text-gray-700"><strong>AI Integration:</strong> Connect OpenAI API to the 'Generate' button.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <input type="checkbox" className="mt-1 h-4 w-4 text-indigo-600 rounded border-gray-300" />
                            <span className="text-gray-700"><strong>PDF Export:</strong> Implement html2pdf to download the preview area.</span>
                        </li>
                    </ul>
                </section>
            </div>
        </RbStepShell>
    );
};

export default RbBuild;
