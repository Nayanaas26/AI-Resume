import React, { useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Check, Save } from 'lucide-react';

const RbStepShell = ({ stepId, promptText, children }) => {
    const { setPromptContent, stepStatus, setArtifactProvided } = useOutletContext();
    const [localContent, setLocalContent] = useState('');

    useEffect(() => {
        // Set the prompt for the Build Panel
        setPromptContent(promptText);

        // Load any saved artifact data (e.g. user notes)
        const savedArtifact = localStorage.getItem(`rb_${stepId}_artifact`);
        if (savedArtifact) {
            setLocalContent(savedArtifact);
            setArtifactProvided(true); // Valid if loaded
        } else {
            setArtifactProvided(false);
        }
    }, [stepId, promptText, setPromptContent, setArtifactProvided]);

    const handleContentChange = (val) => {
        setLocalContent(val);
        setArtifactProvided(val.trim().length > 0);
    };

    const handleSave = () => {
        localStorage.setItem(`rb_${stepId}_artifact`, localContent);
        // We don't necessarily set status to completed here, that's done via "It Worked" in the panel.
        // But we could auto-complete if we wanted. The requirement says "Next disabled until artifact uploaded."
        // If "upload" means "It Worked", then we stick to the panel.
        // If "upload" means entering data here, we might need to link them.
        // For "Build Track", usually the "Artifact" is the resulting code.
        // For now, I'll assume "It Worked" triggers the completion.
    };

    return (
        <div className="space-y-6">
            <div className="prose prose-zinc max-w-none text-gray-600">
                {children}
            </div>

            {/* Optional: User notes or additional inputs for this step */}
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">Your Notes / Artifacts</h3>
                <textarea
                    value={localContent}
                    onChange={(e) => handleContentChange(e.target.value)}
                    placeholder="Paste any relevant links, notes, or IDs here..."
                    className="w-full h-32 p-3 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-[#8B0000] focus:border-[#8B0000] resize-y"
                />
                <div className="mt-4 flex justify-end">
                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 px-4 py-2 bg-[#8B0000] text-white text-sm font-medium rounded-md hover:bg-[#8B0000] transition"
                    >
                        <Save className="h-4 w-4" />
                        Save Notes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RbStepShell;
