import React, { useState, useEffect } from 'react';
import RbStepShell from '../../components/rb/RbStepShell';
import { CheckCircle, AlertOctagon, RotateCcw } from 'lucide-react';

const PROMPT = `Step 7: Testing Strategy.
Define the test cases:
1. Unit Tests: Test utility functions (ATS Scorer, PDF Generator).
2. Integration Tests: Test Template Switching, Data Persistence.
3. E2E Tests: Full user journey from Details -> Preview -> Export.
Output a checklist of critical test scenarios.`;

const RbTest = () => {
    const [checklist, setChecklist] = useState({});

    // Initialize from LocalStorage
    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('rb_test_checklist') || '{}');
        setChecklist(saved);
    }, []);

    // Persist to LocalStorage
    const handleToggle = (id) => {
        const updated = { ...checklist, [id]: !checklist[id] };
        setChecklist(updated);
        localStorage.setItem('rb_test_checklist', JSON.stringify(updated));
    };

    const tests = [
        { id: 't1', label: 'All form sections save to localStorage', hint: 'Reload page completely to verify data persistence.' },
        { id: 't2', label: 'Live preview updates in real-time', hint: 'Type in a field and watch the preview update instantly.' },
        { id: 't3', label: 'Template switching preserves data', hint: 'Switch from Modern to Minimal and back.' },
        { id: 't4', label: 'Color theme persists after refresh', hint: 'Select a color, refresh, and verify it stays selected.' },
        { id: 't5', label: 'ATS score calculates correctly', hint: 'Verify score increases when you add sections.' },
        { id: 't6', label: 'Score updates live on edit', hint: 'Watch score change as you type in fields.' },
        { id: 't7', label: 'Export buttons work (copy/download)', hint: 'Click Download PDF and verify the toast message.' },
        { id: 't8', label: 'Empty states handled gracefully', hint: 'Clear all data and verify no crashes.' },
        { id: 't9', label: 'Mobile responsive layout works', hint: 'Resize window to mobile width and check layout.' },
        { id: 't10', label: 'No console errors on any page', hint: 'Open F12 Console and navigate through the app.' }
    ];

    const passedCount = tests.filter(t => checklist[t.id]).length;
    const allPassed = passedCount === 10;

    return (
        <RbStepShell stepId="07-test" promptText={PROMPT}>
            <div className="space-y-6">
                <div className={`p-6 rounded-xl border-l-4 shadow-sm flex items-center justify-between ${allPassed ? 'bg-green-50 border-green-500' : 'bg-amber-50 border-amber-500'}`}>
                    <div>
                        <h1 className={`text-xl font-bold ${allPassed ? 'text-green-800' : 'text-amber-800'}`}>
                            {allPassed ? 'Ready to Ship! 🚀' : 'Testing in Progress 🚧'}
                        </h1>
                        <p className={`mt-1 text-sm font-medium ${allPassed ? 'text-green-700' : 'text-amber-700'}`}>
                            {allPassed ? 'All systems go. Proceed to the next step.' : `Complete all tests to verify stability. (${passedCount}/10)`}
                        </p>
                    </div>
                    <div className="text-3xl font-black opacity-20">
                        {passedCount}/10
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                    <div className="p-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-[#8B0000]" />
                            Manual Verification Checklist
                        </h3>
                        {passedCount > 0 && (
                            <button
                                onClick={() => {
                                    if (window.confirm('Reset all test progress?')) {
                                        setChecklist({});
                                        localStorage.setItem('rb_test_checklist', '{}');
                                    }
                                }}
                                className="text-xs text-gray-500 hover:text-red-600 flex items-center gap-1"
                            >
                                <RotateCcw className="w-3 h-3" /> Reset
                            </button>
                        )}
                    </div>
                    <div className="divide-y divide-gray-100">
                        {tests.map((test) => (
                            <label
                                key={test.id}
                                className={`flex items-start p-4 cursor-pointer transition-colors ${checklist[test.id] ? 'bg-green-50/50' : 'hover:bg-gray-50'}`}
                            >
                                <input
                                    type="checkbox"
                                    checked={!!checklist[test.id]}
                                    onChange={() => handleToggle(test.id)}
                                    className="mt-1 w-5 h-5 text-[#8B0000] rounded border-gray-300 focus:ring-[#8B0000] cursor-pointer"
                                />
                                <div className="ml-3 flex-1">
                                    <span className={`block text-sm font-medium ${checklist[test.id] ? 'text-gray-900 line-through opacity-60' : 'text-gray-900'}`}>
                                        {test.label}
                                    </span>
                                    <span className="text-xs text-gray-500 block mt-0.5">
                                        Hint: {test.hint}
                                    </span>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>
            </div>
        </RbStepShell>
    );
};

export default RbTest;
