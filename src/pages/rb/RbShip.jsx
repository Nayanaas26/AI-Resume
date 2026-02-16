import React from 'react';
import RbStepShell from '../../components/rb/RbStepShell';

const PROMPT = `Step 8: Ship & Deploy.
Prepare for launch:
1. Optimize build (assets, lazy loading).
2. Deploy to Netlify/Vercel.
3. Verify Supabase production environment.
4. Final Polish (Favicon, OG Tags, Analytics).
Output a deployment checklist and the final "Go Live" command/procedure.`;

const RbShip = () => {
    return (
        <RbStepShell stepId="08-ship" promptText={PROMPT}>
            <div className="space-y-6">
                <div className="bg-green-50 border-l-4 border-green-400 p-4">
                    <p className="text-green-700 font-medium">
                        🚢 <strong>Ready for Takeoff?</strong>
                    </p>
                    <p className="text-green-600 text-sm mt-1">
                        Ensure all items below are checked before marking this step as complete.
                    </p>
                </div>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Pre-Flight Checklist</h2>
                    <div className="space-y-2">
                        <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="h-5 w-5 text-indigo-600 rounded" />
                            <span className="text-gray-700"><strong>Environment Variables:</strong> Production API keys set in Vercel/Netlify.</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="h-5 w-5 text-indigo-600 rounded" />
                            <span className="text-gray-700"><strong>Build Optimization:</strong> Ran `npm run build` locally with no errors.</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="h-5 w-5 text-indigo-600 rounded" />
                            <span className="text-gray-700"><strong>Supabase RLS:</strong> Row Level Security policies enabled (Users can only see their own resumes).</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-white border border-gray-200 rounded-md cursor-pointer hover:bg-gray-50">
                            <input type="checkbox" className="h-5 w-5 text-indigo-600 rounded" />
                            <span className="text-gray-700"><strong>Metadata:</strong> Favicon updated, Title and Meta Description set in `index.html`.</span>
                        </label>
                    </div>
                </section>

                <div className="pt-4 flex justify-end">
                    <button className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg shadow hover:bg-indigo-700 transition">
                        Deploy Now 🚀
                    </button>
                </div>
            </div>
        </RbStepShell>
    );
};

export default RbShip;
