import React, { useState, useEffect } from 'react';
import { Copy, ExternalLink, AlertCircle, CheckCircle, ChevronRight } from 'lucide-react';

const RbBuildPanel = ({ contentToCopy = "", onStatusChange, currentStatus }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(contentToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="h-full flex flex-col bg-white border-l border-gray-200">
            <div className="p-4 border-b border-gray-200 bg-gray-50">
                <h3 className="font-semibold text-gray-900">Build Assistant</h3>
                <p className="text-sm text-gray-500 mt-1">Generate this step in Lovable</p>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-6">
                {/* Copy Section */}
                <div className="space-y-2">
                    <label className="text-xs font-semibold uppercase text-gray-500 tracking-wider">
                        Prompt Context
                    </label>
                    <div className="relative">
                        <textarea
                            className="w-full h-48 p-3 text-sm border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none font-mono bg-gray-50"
                            value={contentToCopy}
                            readOnly
                        />
                        <button
                            onClick={handleCopy}
                            className="absolute top-2 right-2 p-2 bg-white border border-gray-200 rounded-md shadow-sm hover:bg-gray-50 text-gray-600 transition-colors"
                            title="Copy to clipboard"
                        >
                            {copied ? <CheckCircle className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                        </button>
                    </div>
                    <button
                        onClick={handleCopy}
                        className="w-full py-2 px-4 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 flex items-center justify-center gap-2 font-medium transition-colors"
                    >
                        {copied ? 'Copied!' : 'Copy Prompt'}
                    </button>
                </div>

                {/* Action Section */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                    <a
                        href="https://lovable.dev/projects"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2 px-4 bg-white border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 flex items-center justify-center gap-2 font-medium transition-colors"
                    >
                        <ExternalLink className="h-4 w-4" />
                        Open Lovable
                    </a>
                </div>

                {/* Status Section */}
                <div className="space-y-3 pt-4 border-t border-gray-100">
                    <label className="text-xs font-semibold uppercase text-gray-500 tracking-wider">
                        Step Status
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        <button
                            onClick={() => onStatusChange('completed')}
                            className={`p-3 rounded-lg border text-sm font-medium flex flex-col items-center gap-2 transition-all ${currentStatus === 'completed'
                                ? 'bg-green-50 border-green-200 text-green-700 ring-1 ring-green-500'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                }`}
                        >
                            <CheckCircle className={`h-5 w-5 ${currentStatus === 'completed' ? 'text-green-600' : 'text-gray-400'}`} />
                            It Worked
                        </button>
                        <button
                            onClick={() => onStatusChange('error')}
                            className={`p-3 rounded-lg border text-sm font-medium flex flex-col items-center gap-2 transition-all ${currentStatus === 'error'
                                ? 'bg-red-50 border-red-200 text-red-700 ring-1 ring-red-500'
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                                }`}
                        >
                            <AlertCircle className={`h-5 w-5 ${currentStatus === 'error' ? 'text-red-600' : 'text-gray-400'}`} />
                            Has Errors
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RbBuildPanel;
