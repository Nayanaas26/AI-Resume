import React from 'react';
import RbStepShell from '../../components/rb/RbStepShell';

const PROMPT = `Step 2: Market Analysis for AI Resume Builder.
Analyze:
- Competitors (e.g., Teal, Rezi, kickresume).
- Market gaps (pricing, usability, AI quality).
- SWOT Analysis.
Output a detailed Market Analysis including Total Addressable Market (TAM) estimation.`;

const RbMarket = () => {
    return (
        <RbStepShell stepId="02-market" promptText={PROMPT}>
            <div className="space-y-8">
                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Competitor Landscape</h2>
                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm text-left">
                            <thead className="bg-gray-100 text-gray-700 font-bold">
                                <tr>
                                    <th className="px-4 py-2 rounded-tl-lg">Competitor</th>
                                    <th className="px-4 py-2">Strengths</th>
                                    <th className="px-4 py-2 rounded-tr-lg">Weaknesses</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                <tr>
                                    <td className="px-4 py-3 font-medium">Teal</td>
                                    <td className="px-4 py-3">Strong job tracking, keyword analysis.</td>
                                    <td className="px-4 py-3">Complex UI, expensive premium tier.</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium">Rezi</td>
                                    <td className="px-4 py-3">ATS-focused, simple formatting.</td>
                                    <td className="px-4 py-3">Limited customization, rigid templates.</td>
                                </tr>
                                <tr>
                                    <td className="px-4 py-3 font-medium">ChatGPT (Raw)</td>
                                    <td className="px-4 py-3">Free, flexible generative capabilities.</td>
                                    <td className="px-4 py-3">No structure, requires extensive prompting.</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-4">SWOT Analysis</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-green-50 border border-green-100 rounded-lg">
                            <h3 className="font-bold text-green-800 mb-2">Strengths</h3>
                            <ul className="list-disc pl-4 text-green-700 text-sm space-y-1">
                                <li>Integrated AI writing assistant.</li>
                                <li>Real-time visual preview.</li>
                                <li>Focus on "Build Track" educational value.</li>
                            </ul>
                        </div>
                        <div className="p-4 bg-red-50 border border-red-100 rounded-lg">
                            <h3 className="font-bold text-red-800 mb-2">Weaknesses</h3>
                            <ul className="list-disc pl-4 text-red-700 text-sm space-y-1">
                                <li>New entrant with zero brand recognition.</li>
                                <li>Limited template library initially.</li>
                            </ul>
                        </div>
                        <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg">
                            <h3 className="font-bold text-blue-800 mb-2">Opportunities</h3>
                            <ul className="list-disc pl-4 text-blue-700 text-sm space-y-1">
                                <li>Integration with LinkedIn for import.</li>
                                <li>Partnerships with coding bootcamps.</li>
                            </ul>
                        </div>
                        <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-lg">
                            <h3 className="font-bold text-yellow-800 mb-2">Threats</h3>
                            <ul className="list-disc pl-4 text-yellow-700 text-sm space-y-1">
                                <li>LinkedIn adding native AI resume features.</li>
                                <li>Oversaturation of "AI Wrapper" tools.</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
        </RbStepShell>
    );
};

export default RbMarket;
