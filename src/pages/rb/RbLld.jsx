import React from 'react';
import RbStepShell from '../../components/rb/RbStepShell';

const PROMPT = `Step 5: Low Level Design (LLD).
Detail the internal logic of key components:
1. 'ResumeBuilder' component state management (Zustand/Redux).
2. 'AIGenerator' service utility function.
3. Database Schema (Supabase tables: 'users', 'resumes', 'templates').
Output pseudo-code for the main state slice and SQL for tables.`;

const RbLld = () => {
    return (
        <RbStepShell stepId="05-lld" promptText={PROMPT}>
            <div className="space-y-8">
                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Database Schema (Supabase)</h2>
                    <div className="space-y-4">
                        <div className="border border-gray-200 rounded-md overflow-hidden">
                            <div className="bg-gray-100 px-4 py-2 font-mono font-bold text-sm text-gray-700 border-b">Table: resumes</div>
                            <div className="p-4 bg-white text-xs font-mono space-y-2">
                                <div className="flex justify-between"><span className="text-purple-700">id</span> <span className="text-gray-500">uuid (PK)</span></div>
                                <div className="flex justify-between"><span className="text-purple-700">user_id</span> <span className="text-gray-500">uuid (FK -&gt; auth.users)</span></div>
                                <div className="flex justify-between"><span className="text-purple-700">title</span> <span className="text-gray-500">text</span></div>
                                <div className="flex justify-between"><span className="text-purple-700">content</span> <span className="text-gray-500">jsonb (stores full resume tree)</span></div>
                                <div className="flex justify-between"><span className="text-purple-700">template_id</span> <span className="text-gray-500">text</span></div>
                                <div className="flex justify-between"><span className="text-purple-700">created_at</span> <span className="text-gray-500">timestamptz</span></div>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">State Management (Zustand)</h2>
                    <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-xs shadow-lg">
                        <pre>{`
interface ResumeState {
  data: ResumeData;
  isGenerating: boolean;
  
  // Actions
  updateSection: (section: SectionKey, payload: any) => void;
  setGenerating: (status: boolean) => void;
  loadResume: (id: string) => Promise<void>;
  saveResume: () => Promise<void>;
}

const useResumeStore = create<ResumeState>((set) => ({
  data: initialData,
  isGenerating: false,
  updateSection: (key, payload) => 
    set((state) => ({ data: { ...state.data, [key]: payload } })),
}));
                        `}</pre>
                    </div>
                </section>
            </div>
        </RbStepShell>
    );
};

export default RbLld;
