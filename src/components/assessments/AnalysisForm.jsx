import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/Card';
import { Code, Building, FileText, ArrowRight } from 'lucide-react';

const AnalysisForm = ({ onAnalyze }) => {
    const [formData, setFormData] = useState({
        company: '',
        role: '',
        jdText: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        onAnalyze(formData);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>New Assessment</CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Building className="w-4 h-4" /> Company Name
                            </label>
                            <input
                                type="text"
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="e.g. Google, Amazon, Startup..."
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                                <Code className="w-4 h-4" /> Role Title
                            </label>
                            <input
                                type="text"
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="e.g. Frontend Developer, SDE-1"
                                value={formData.role}
                                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                            <FileText className="w-4 h-4" /> Job Description
                        </label>
                        <textarea
                            className="w-full p-3 border border-gray-300 rounded-md h-40 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                            placeholder="Paste the full job description here..."
                            value={formData.jdText}
                            onChange={(e) => setFormData({ ...formData, jdText: e.target.value })}
                            required
                        />
                        <div className="flex justify-between items-center">
                            {formData.jdText.length > 0 && formData.jdText.length < 200 && (
                                <p className="text-xs text-amber-600 font-medium">
                                    ⚠️ JD is short. Paste full text for deeper analysis.
                                </p>
                            )}
                            <p className="text-xs text-gray-500 ml-auto">
                                {formData.jdText.length} characters
                            </p>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 font-medium"
                    >
                        Analyze & Generate Plan <ArrowRight className="ml-2 w-4 h-4" />
                    </button>
                </form>
            </CardContent>
        </Card>
    );
};

export default AnalysisForm;
