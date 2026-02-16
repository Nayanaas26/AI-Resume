import React, { useState, useEffect } from 'react';
import { Save, Download, RefreshCw, ChevronLeft, Plus, Trash2, LineChart, Printer, Copy, X, ChevronDown, ChevronUp, Github, Globe, Sparkles, Loader2, Check, LayoutTemplate } from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculateScore } from '../../utils/resumeScorer';

const ResumeBuilder = () => {
    // Initial State Structure
    // Initial State Structure
    const [resumeData, setResumeData] = useState(() => {
        const saved = localStorage.getItem('resumeBuilderData');
        const defaultState = {
            personalInfo: {
                fullName: '',
                email: '',
                phone: '',
                location: '',
                website: '',
                linkedin: ''
            },
            summary: '',
            education: [],
            experience: [],
            projects: [],
            skills: { technical: [], soft: [], tools: [] } // New Structure
        };

        if (saved) {
            try {
                const parsed = JSON.parse(saved);

                // DATA MIGRATION LOGIC
                // 1. Migrate Skills (String -> Object)
                let migratedSkills = defaultState.skills;
                if (typeof parsed.skills === 'string') {
                    migratedSkills = {
                        technical: parsed.skills.split(',').map(s => s.trim()).filter(Boolean),
                        soft: [],
                        tools: []
                    };
                } else if (parsed.skills) {
                    migratedSkills = { ...defaultState.skills, ...parsed.skills };
                }

                // 2. Migrate Projects (Add new fields)
                const migratedProjects = (parsed.projects || []).map(p => ({
                    ...p,
                    techStack: p.techStack || [],
                    liveUrl: p.liveUrl || p.link || '', // flexible fallback
                    githubUrl: p.githubUrl || '',
                    isOpen: false // UI state
                }));

                return {
                    ...defaultState,
                    ...parsed,
                    projects: migratedProjects,
                    skills: migratedSkills,
                    personalInfo: { ...defaultState.personalInfo, ...parsed.personalInfo }
                };
            } catch (e) {
                console.error("Migration failed", e);
                return defaultState;
            }
        }
        return defaultState;
    });

    const [isSuggesting, setIsSuggesting] = useState(false);
    const [activeSkillCategory, setActiveSkillCategory] = useState('technical');
    const [skillInput, setSkillInput] = useState('');

    const [selectedTemplate, setSelectedTemplate] = useState(() => {
        return localStorage.getItem('resumeTemplate') || 'classic';
    });

    const [selectedColor, setSelectedColor] = useState(() => {
        return localStorage.getItem('resumeColor') || '#008080'; // Default Teal
    });

    const [showToast, setShowToast] = useState(false); // For PDF toast

    const [scoreData, setScoreData] = useState({ score: 0, feedback: [], improvements: [] });

    // Persist to LocalStorage & Calculate Score
    useEffect(() => {
        localStorage.setItem('resumeBuilderData', JSON.stringify(resumeData));
        localStorage.setItem('resumeTemplate', selectedTemplate);
        localStorage.setItem('resumeColor', selectedColor);

        // Extended Scoring Logic for "Top 3 Improvements"
        const baseScore = calculateScore(resumeData);

        // Derive Improvements
        const improvements = [];
        if ((resumeData.projects || []).length < 2) improvements.push("Add at least 2 projects.");
        if ((resumeData.experience || []).length === 0) improvements.push("Add work experience.");
        if (!resumeData.summary || resumeData.summary.split(/\s+/).length < 40) improvements.push("Expand summary (40+ words).");
        if ((resumeData.skills.technical?.length || 0) + (resumeData.skills.soft?.length || 0) + (resumeData.skills.tools?.length || 0) < 8) improvements.push("Add more skills (8+).");

        // Check for numbers in bullets
        const allBullets = [...(resumeData.experience || []), ...(resumeData.projects || [])]
            .map(i => i.description).join(' ');
        if (!/\d/.test(allBullets)) improvements.push("Add numbers to bullets (e.g., '20% growth').");

        setScoreData({ ...baseScore, improvements: improvements.slice(0, 3) });
    }, [resumeData, selectedTemplate, selectedColor]);

    // SKILLS HELPERS
    const addSkill = (e) => {
        if (e.key === 'Enter' && skillInput.trim()) {
            e.preventDefault();
            const newSkill = skillInput.trim();
            if (!resumeData.skills[activeSkillCategory].includes(newSkill)) {
                setResumeData(prev => ({
                    ...prev,
                    skills: {
                        ...prev.skills,
                        [activeSkillCategory]: [...prev.skills[activeSkillCategory], newSkill]
                    }
                }));
            }
            setSkillInput('');
        }
    };

    const removeSkill = (category, skillToRemove) => {
        setResumeData(prev => ({
            ...prev,
            skills: {
                ...prev.skills,
                [category]: prev.skills[category].filter(s => s !== skillToRemove)
            }
        }));
    };

    const suggestSkills = () => {
        setIsSuggesting(true);
        setTimeout(() => {
            setResumeData(prev => ({
                ...prev,
                skills: {
                    technical: [...new Set([...prev.skills.technical, "TypeScript", "React", "Node.js", "PostgreSQL", "GraphQL"])],
                    soft: [...new Set([...prev.skills.soft, "Team Leadership", "Problem Solving"])],
                    tools: [...new Set([...prev.skills.tools, "Git", "Docker", "AWS"])]
                }
            }));
            setIsSuggesting(false);
        }, 1000);
    };

    // PROJECT HELPERS
    const toggleProject = (index) => {
        setResumeData(prev => {
            const newProjects = [...prev.projects];
            newProjects[index] = { ...newProjects[index], isOpen: !newProjects[index].isOpen };
            return { ...prev, projects: newProjects };
        });
    };

    const addProjectTag = (index, e) => {
        if (e.key === 'Enter' && e.target.value.trim()) {
            e.preventDefault();
            const newTag = e.target.value.trim();
            setResumeData(prev => {
                const newProjects = [...prev.projects];
                if (!newProjects[index].techStack) newProjects[index].techStack = [];
                if (!newProjects[index].techStack.includes(newTag)) {
                    newProjects[index].techStack.push(newTag);
                }
                return { ...prev, projects: newProjects };
            });
            e.target.value = '';
        }
    };

    const removeProjectTag = (projIndex, tagToRemove) => {
        setResumeData(prev => {
            const newProjects = [...prev.projects];
            newProjects[projIndex].techStack = newProjects[projIndex].techStack.filter(t => t !== tagToRemove);
            return { ...prev, projects: newProjects };
        });
    };

    // Bullet Guidance Helper
    const checkBullet = (text) => {
        if (!text) return null;
        const warnings = [];
        const actionVerbs = ['led', 'built', 'developed', 'created', 'managed', 'improved', 'increased', 'reduced', 'designed', 'implemented', 'optimized', 'automated'];
        if (!actionVerbs.some(verb => text.toLowerCase().startsWith(verb))) warnings.push("Start with a strong action verb.");
        if (!/\d/.test(text)) warnings.push("Add measurable impact (numbers).");
        return warnings.length > 0 ? warnings.join(" ") : null;
    };

    const handlePersonalInfoChange = (e) => {
        const { name, value } = e.target;
        setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [name]: value }
        }));
    };

    const handleSummaryChange = (e) => {
        setResumeData(prev => ({ ...prev, summary: e.target.value }));
    };

    // Generic handler for array-based fields
    const addItem = (field) => {
        const newItem = field === 'education' ? { school: '', degree: '', year: '' } :
            field === 'experience' ? { company: '', role: '', duration: '', description: '' } :
                field === 'projects' ? { name: '', description: '', link: '' } :
                    {};

        setResumeData(prev => ({
            ...prev,
            [field]: [...(prev[field] || []), newItem]
        }));
    };

    const updateItem = (field, index, key, value) => {
        const updatedList = [...resumeData[field]];
        updatedList[index] = { ...updatedList[index], [key]: value };
        setResumeData(prev => ({ ...prev, [field]: updatedList }));
    };

    const removeItem = (field, index) => {
        setResumeData(prev => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index)
        }));
    };

    const loadSampleData = () => {
        setResumeData({
            personalInfo: {
                fullName: 'Alex Morgan',
                email: 'alex.morgan@example.com',
                phone: '+1 (555) 123-4567',
                location: 'San Francisco, CA',
                website: 'alexmorgan.dev',
                linkedin: 'linkedin.com/in/alexmorgan'
            },
            summary: 'Senior Full Stack Developer with 5+ years of experience building scalable web applications. Passionate about clean code, user experience, and AI integration.',
            education: [
                { school: 'University of California, Berkeley', degree: 'B.S. Computer Science', year: '2018' }
            ],
            experience: [
                { company: 'TechNova', role: 'Senior Developer', duration: '2021 - Present', description: 'Led a team of 5 developers to rebuild the core platform using React and Node.js. Improved performance by 40%.' },
                { company: 'StartUp Inc', role: 'Frontend Developer', duration: '2018 - 2021', description: 'Developed responsive UI components and implemented a new design system.' }
            ],
            projects: [
                { name: 'AI Resume Builder', description: 'A React-based tool to generate ATS-friendly resumes.', liveUrl: 'resume-builder.demo', githubUrl: 'github.com/alex/resume-builder', techStack: ['React', 'Tailwind', 'Vite'], isOpen: true }
            ],
            skills: {
                technical: ['React', 'Node.js', 'TypeScript', 'Tailwind CSS'],
                soft: ['Communication', 'Leadership'],
                tools: ['Git', 'VS Code']
            }
        });
    };

    const validateForExport = () => {
        if (!resumeData.personalInfo.fullName) {
            alert("Please enter your Full Name before exporting.");
            return false;
        }
        if ((resumeData.experience.length === 0 && resumeData.projects.length === 0) || !resumeData.summary) {
            if (!confirm("Your resume seems incomplete (missing summary, experience, or projects). Do you still want to export?")) {
                return false;
            }
        }
        return true;
    };

    const handlePrint = () => {
        if (validateForExport()) {
            window.print();
        }
    };

    const handleCopyText = () => {
        if (!validateForExport()) return;

        const { personalInfo, summary, experience, education, projects, skills } = resumeData;

        let text = `${personalInfo.fullName.toUpperCase()}\n`;
        text += `${personalInfo.email} | ${personalInfo.phone} | ${personalInfo.location}\n`;
        text += `${personalInfo.linkedin}\n\n`;

        if (summary) text += `SUMMARY\n${summary}\n\n`;

        if (experience.length > 0) {
            text += `EXPERIENCE\n`;
            experience.forEach(exp => {
                text += `${exp.role} at ${exp.company} (${exp.duration})\n${exp.description}\n\n`;
            });
        }

        if (projects.length > 0) {
            text += `PROJECTS\n`;
            projects.forEach(proj => {
                text += `${proj.name} - ${proj.link}\n${proj.description}\n\n`;
            });
        }

        if (education.length > 0) {
            text += `EDUCATION\n`;
            education.forEach(edu => {
                text += `${edu.school} - ${edu.degree} (${edu.year})\n`;
            });
            text += `\n`;
        }

        if (skills) text += `SKILLS\n${skills}\n`;

        navigator.clipboard.writeText(text);
        alert("Resume copied to clipboard as plain text!");
    };

    const handleDownload = () => {
        // Mock PDF generation
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    // COLOR PALETTE
    const colors = [
        { name: 'Teal', hex: '#008080' },
        { name: 'Navy', hex: '#243c5a' },
        { name: 'Burgundy', hex: '#8f1d21' },
        { name: 'Forest', hex: '#2e8b57' },
        { name: 'Charcoal', hex: '#404040' }
    ];

    return (
        <div className="flex h-screen bg-[#F7F6F3] overflow-hidden font-sans print:h-auto print:overflow-visible relative">
            {/* Toast Notification */}
            {showToast && (
                <div className="absolute top-4 right-1/2 translate-x-1/2 z-50 bg-gray-900 text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 animate-bounce-in">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-sm font-medium">PDF export ready! Check your downloads.</span>
                </div>
            )}

            <style>{`
                @media print {
                    @page { margin: 0; size: auto; }
                    body { background: white; }
                    #resume-preview-container {
                        width: 100% !important;
                        position: absolute;
                        left: 0;
                        top: 0;
                        margin: 0 !important;
                        padding: 0 !important;
                        box-shadow: none !important;
                        transform: none !important;
                        min-height: auto !important;
                    }
                    /* Ensure background colors print */
                    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
                    /* Hide everything else */
                    .no-print, .w-1/2, header, section, button, .template-controls { display: none !important; }
                }
                /* Custom Scrollbar for Form */
                ::-webkit-scrollbar { width: 6px; }
                ::-webkit-scrollbar-track { background: transparent; }
                ::-webkit-scrollbar-thumb { background: #dcdcdc; border-radius: 3px; }
                ::-webkit-scrollbar-thumb:hover { background: #b0b0b0; }
            `}</style>

            {/* Left Panel: Form Input (Scrollable) */}
            <div className="w-1/2 h-full overflow-y-auto border-r border-gray-200 bg-white p-8 pb-32 print:hidden">
                <div className="max-w-2xl mx-auto space-y-10">
                    <div className="flex items-center justify-between">
                        <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-[#8B0000] transition-colors">
                            <ChevronLeft className="w-4 h-4" /> Back to Home
                        </Link>
                        <button
                            onClick={loadSampleData}
                            className="flex items-center gap-2 text-sm font-medium text-[#8B0000] hover:text-[#660000] transition-colors"
                        >
                            <RefreshCw className="w-4 h-4" /> Load Sample Data
                        </button>
                    </div>

                    <header className="space-y-4">
                        <div>
                            <h1 className="text-3xl font-serif font-bold text-gray-900">Resume Builder</h1>
                            <p className="text-gray-500">Enter your details below. The preview will update automatically.</p>
                        </div>

                        {/* AI Score Card (Circular Progress) */}
                        <div className="bg-[#F7F6F3] border border-[#dcdcdc] rounded-xl p-4 flex items-start gap-5 shadow-sm">
                            <div className="relative flex-shrink-0 w-20 h-20">
                                {/* Circular Progress SVG */}
                                <svg className="w-full h-full transform -rotate-90">
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        stroke="white"
                                        strokeWidth="8"
                                        fill="transparent"
                                        className="drop-shadow-sm"
                                    />
                                    <circle
                                        cx="40"
                                        cy="40"
                                        r="36"
                                        stroke={scoreData.score >= 71 ? "#10b981" : scoreData.score >= 41 ? "#f59e0b" : "#ef4444"}
                                        strokeWidth="8"
                                        fill="transparent"
                                        strokeDasharray={226.2} // 2 * pi * 36
                                        strokeDashoffset={226.2 - (226.2 * scoreData.score) / 100}
                                        strokeLinecap="round"
                                        className="transition-all duration-1000 ease-out"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center flex-col">
                                    <span className={`text-xl font-bold ${scoreData.score >= 71 ? 'text-green-600' : scoreData.score >= 41 ? 'text-amber-600' : 'text-red-600'}`}>
                                        {scoreData.score}
                                    </span>
                                    <span className="text-[10px] font-medium text-gray-400 uppercase">Score</span>
                                </div>
                            </div>

                            <div className="flex-1">
                                <h3 className="font-bold text-gray-900 flex items-center gap-2 mb-1">
                                    <LineChart className="w-4 h-4 text-[#8B0000]" />
                                    ATS Readiness
                                </h3>
                                <div className={`text-xs font-medium mb-3 px-2 py-0.5 rounded-full inline-block ${scoreData.score >= 71 ? 'bg-green-100 text-green-700' :
                                        scoreData.score >= 41 ? 'bg-amber-100 text-amber-700' :
                                            'bg-red-100 text-red-700'
                                    }`}>
                                    {scoreData.score >= 71 ? 'Strong Resume' : scoreData.score >= 41 ? 'Getting There' : 'Needs Work'}
                                </div>

                                {scoreData.improvements.length > 0 ? (
                                    <div className="space-y-1.5">
                                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Top Improvements:</p>
                                        <ul className="space-y-1">
                                            {scoreData.improvements.slice(0, 3).map((tip, i) => (
                                                <li key={i} className="text-xs text-gray-700 flex items-start gap-1.5">
                                                    <span className="text-red-500 mt-px font-bold">•</span> {tip}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                ) : (
                                    <p className="text-xs text-green-600 mt-1 font-medium flex items-center gap-1">
                                        <Sparkles className="w-3 h-3" /> Excellent! You're ready to apply.
                                    </p>
                                )}
                            </div>
                        </div>
                    </header>

                    {/* Personal Info */}
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">Personal Information</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input name="fullName" value={resumeData.personalInfo.fullName} onChange={handlePersonalInfoChange} type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#8B0000] focus:border-transparent outline-none transition-all" placeholder="e.g. Alex Morgan" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input name="email" value={resumeData.personalInfo.email} onChange={handlePersonalInfoChange} type="email" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#8B0000] focus:border-transparent outline-none transition-all" placeholder="alex@example.com" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                <input name="phone" value={resumeData.personalInfo.phone} onChange={handlePersonalInfoChange} type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#8B0000] focus:border-transparent outline-none transition-all" placeholder="+1 555 000-0000" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <input name="location" value={resumeData.personalInfo.location} onChange={handlePersonalInfoChange} type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#8B0000] focus:border-transparent outline-none transition-all" placeholder="City, Country" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn / Website</label>
                                <input name="linkedin" value={resumeData.personalInfo.linkedin} onChange={handlePersonalInfoChange} type="text" className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#8B0000] focus:border-transparent outline-none transition-all" placeholder="linkedin.com/in/..." />
                            </div>
                        </div>
                    </section>

                    {/* Summary */}
                    <section className="space-y-4">
                        <h2 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2">Professional Summary</h2>
                        <textarea
                            value={resumeData.summary}
                            onChange={handleSummaryChange}
                            rows={4}
                            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#8B0000] focus:border-transparent outline-none transition-all"
                            placeholder="Write a brief summary of your professional background and key achievements..."
                        />
                    </section>

                    {/* Experience */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                            <h2 className="text-lg font-semibold text-gray-900">Experience</h2>
                            <button onClick={() => addItem('experience')} className="text-xs font-medium text-[#8B0000] flex items-center gap-1 hover:text-[#660000]"><Plus className="w-3 h-3" /> Add Position</button>
                        </div>
                        <div className="space-y-6">
                            {resumeData.experience.map((exp, index) => (
                                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-100 space-y-3 relative group">
                                    <button onClick={() => removeItem('experience', index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input value={exp.role} onChange={(e) => updateItem('experience', index, 'role', e.target.value)} type="text" placeholder="Job Title" className="w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                        <input value={exp.company} onChange={(e) => updateItem('experience', index, 'company', e.target.value)} type="text" placeholder="Company" className="w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                        <input value={exp.duration} onChange={(e) => updateItem('experience', index, 'duration', e.target.value)} type="text" placeholder="Duration (e.g. 2020 - Present)" className="col-span-2 w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                        <textarea value={exp.description} onChange={(e) => updateItem('experience', index, 'description', e.target.value)} rows={3} placeholder="Description of responsibilities" className="col-span-2 w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                        {checkBullet(exp.description) && <p className="col-span-2 text-xs text-orange-600 flex items-center gap-1">💡 {checkBullet(exp.description)}</p>}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Education */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                            <h2 className="text-lg font-semibold text-gray-900">Education</h2>
                            <button onClick={() => addItem('education')} className="text-xs font-medium text-[#8B0000] flex items-center gap-1 hover:text-[#660000]"><Plus className="w-3 h-3" /> Add Education</button>
                        </div>
                        <div className="space-y-4">
                            {resumeData.education.map((edu, index) => (
                                <div key={index} className="p-4 bg-gray-50 rounded-lg border border-gray-100 space-y-3 relative group">
                                    <button onClick={() => removeItem('education', index)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-4 h-4" /></button>
                                    <div className="grid grid-cols-2 gap-3">
                                        <input value={edu.school} onChange={(e) => updateItem('education', index, 'school', e.target.value)} type="text" placeholder="School / University" className="w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                        <input value={edu.degree} onChange={(e) => updateItem('education', index, 'degree', e.target.value)} type="text" placeholder="Degree" className="w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                        <input value={edu.year} onChange={(e) => updateItem('education', index, 'year', e.target.value)} type="text" placeholder="Year" className="col-span-2 w-full p-2 border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Projects (New Accordion UI) */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                            <h2 className="text-lg font-semibold text-gray-900">Projects</h2>
                            <button onClick={() => addItem('projects')} className="text-xs font-medium text-[#8B0000] flex items-center gap-1 hover:text-[#660000]"><Plus className="w-3 h-3" /> Add Project</button>
                        </div>
                        <div className="space-y-3">
                            {(resumeData.projects || []).map((proj, index) => (
                                <div key={index} className="bg-gray-50 rounded-lg border border-gray-100 overflow-hidden">
                                    <div
                                        onClick={() => toggleProject(index)}
                                        className="p-3 flex items-center justify-between cursor-pointer hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="font-medium text-gray-900 text-sm">{proj.name || '(New Project)'}</div>
                                        <div className="flex items-center gap-2">
                                            <button onClick={(e) => { e.stopPropagation(); removeItem('projects', index); }} className="text-gray-400 hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                                            {proj.isOpen ? <ChevronUp className="w-4 h-4 text-gray-400" /> : <ChevronDown className="w-4 h-4 text-gray-400" />}
                                        </div>
                                    </div>

                                    {/* Collapsible Content */}
                                    {proj.isOpen && (
                                        <div className="p-4 border-t border-gray-100 space-y-3 bg-white">
                                            <input value={proj.name} onChange={(e) => updateItem('projects', index, 'name', e.target.value)} type="text" placeholder="Project Title" className="w-full p-2 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />

                                            <div className="grid grid-cols-2 gap-2">
                                                <div className="relative">
                                                    <Globe className="absolute left-2 top-2.5 w-3 h-3 text-gray-400" />
                                                    <input value={proj.liveUrl} onChange={(e) => updateItem('projects', index, 'liveUrl', e.target.value)} type="text" placeholder="Live Demo URL" className="w-full pl-7 p-2 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                                </div>
                                                <div className="relative">
                                                    <Github className="absolute left-2 top-2.5 w-3 h-3 text-gray-400" />
                                                    <input value={proj.githubUrl} onChange={(e) => updateItem('projects', index, 'githubUrl', e.target.value)} type="text" placeholder="GitHub Repo URL" className="w-full pl-7 p-2 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                                </div>
                                            </div>

                                            <div>
                                                <label className="text-xs font-medium text-gray-500 mb-1 block">Tech Stack (Type & Enter)</label>
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                    {(proj.techStack || []).map((tag, tIndex) => (
                                                        <span key={tIndex} className="bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-xs flex items-center gap-1">
                                                            {tag}
                                                            <button onClick={() => removeProjectTag(index, tag)} className="hover:text-red-500"><X className="w-3 h-3" /></button>
                                                        </span>
                                                    ))}
                                                </div>
                                                <input onKeyDown={(e) => addProjectTag(index, e)} type="text" placeholder="Add tech (e.g. React)..." className="w-full p-2 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                            </div>

                                            <div>
                                                <div className="flex justify-between">
                                                    <label className="text-xs font-medium text-gray-500 mb-1 block">Description</label>
                                                    <span className={`text-xs ${(proj.description || '').length > 200 ? 'text-red-500' : 'text-gray-400'}`}>{(proj.description || '').length}/200</span>
                                                </div>
                                                <textarea value={proj.description} onChange={(e) => updateItem('projects', index, 'description', e.target.value)} rows={3} placeholder="What did you build? What was the impact?" className="w-full p-2 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none" />
                                                {checkBullet(proj.description) && <p className="text-xs text-orange-600 flex items-center gap-1 mt-1">💡 {checkBullet(proj.description)}</p>}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Skills (New Categorized UI) */}
                    <section className="space-y-4">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                            <h2 className="text-lg font-semibold text-gray-900">Skills</h2>
                            <button
                                onClick={suggestSkills}
                                disabled={isSuggesting}
                                className="text-xs font-medium text-[#8B0000] flex items-center gap-1 hover:text-[#660000] disabled:opacity-50"
                            >
                                {isSuggesting ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                                {isSuggesting ? 'Loading...' : 'Suggest Skills'}
                            </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
                            {['technical', 'soft', 'tools'].map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveSkillCategory(cat)}
                                    className={`flex-1 py-1.5 text-xs font-medium capitalize rounded-md transition-all ${activeSkillCategory === cat ? 'bg-white shadow text-[#8B0000]' : 'text-gray-500 hover:text-gray-700'}`}
                                >
                                    {cat}
                                    <span className="ml-1 opacity-60">({resumeData.skills[cat]?.length || 0})</span>
                                </button>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
                            <div className="flex flex-wrap gap-2 mb-3">
                                {(resumeData.skills[activeSkillCategory] || []).map((skill, index) => (
                                    <span key={index} className="bg-white border border-gray-200 text-gray-800 px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 shadow-sm">
                                        {skill}
                                        <button onClick={() => removeSkill(activeSkillCategory, skill)} className="text-gray-400 hover:text-red-500"><X className="w-3 h-3" /></button>
                                    </span>
                                ))}
                                {resumeData.skills[activeSkillCategory]?.length === 0 && <span className="text-xs text-gray-400 italic">No skills added yet.</span>}
                            </div>
                            <div className="relative">
                                <Plus className="absolute left-2 top-2.5 w-3 h-3 text-gray-400" />
                                <input
                                    value={skillInput}
                                    onChange={(e) => setSkillInput(e.target.value)}
                                    onKeyDown={addSkill}
                                    type="text"
                                    placeholder={`Type a ${activeSkillCategory} skill and press Enter...`}
                                    className="w-full pl-7 p-2 text-sm bg-white border border-gray-200 rounded focus:ring-1 focus:ring-[#8B0000] outline-none"
                                />
                            </div>
                        </div>
                    </section>
                </div>
            </div>

            {/* Right Panel: Live Preview (Sticky) */}
            <div className={`w-1/2 h-full p-8 flex flex-col items-center overflow-hidden bg-[#525659]`}>
                {/* Visual Template & Color Picker (Top Bar) */}
                <div className="mb-6 w-full max-w-[210mm] flex flex-col gap-4 template-controls">
                    {/* 1. Template Thumbnails */}
                    <div className="flex justify-center gap-4">
                        {[
                            { id: 'classic', label: 'Classic', visual: 'border-t-4' },
                            { id: 'modern', label: 'Modern', visual: 'grid grid-cols-[1fr_2fr]' },
                            { id: 'minimal', label: 'Minimal', visual: 'text-center' }
                        ].map(t => (
                            <button
                                key={t.id}
                                onClick={() => setSelectedTemplate(t.id)}
                                className={`group relative w-28 h-36 bg-white rounded-lg transition-all overflow-hidden ${selectedTemplate === t.id ? 'ring-4 ring-blue-500 ring-offset-2 ring-offset-[#525659]' : 'hover:ring-2 hover:ring-gray-400 opacity-90 hover:opacity-100'}`}
                            >
                                {/* Thumbnail Mockup */}
                                <div className="absolute inset-2 border border-gray-100 flex flex-col gap-1 p-1">
                                    {t.id === 'modern' ? (
                                        <div className="flex h-full gap-1">
                                            <div className="w-1/3 bg-gray-100 h-full rounded-sm"></div>
                                            <div className="w-2/3 space-y-1">
                                                <div className="h-2 w-full bg-gray-200 rounded-sm"></div>
                                                <div className="h-1 w-3/4 bg-gray-100 rounded-sm"></div>
                                                <div className="h-14 w-full bg-gray-50 rounded-sm mt-1"></div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className={`flex flex-col h-full gap-1 ${t.id === 'minimal' ? 'items-center' : ''}`}>
                                            <div className="h-3 w-1/2 bg-gray-200 rounded-sm"></div>
                                            <div className="h-16 w-full bg-gray-50 rounded-sm"></div>
                                            <div className="h-10 w-full bg-gray-50 rounded-sm"></div>
                                        </div>
                                    )}
                                </div>
                                <div className="absolute bottom-0 w-full bg-gray-900/80 text-white text-[10px] font-medium py-1 text-center backdrop-blur-sm">
                                    {t.label}
                                </div>
                                {selectedTemplate === t.id && (
                                    <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-0.5 shadow-sm">
                                        <Check className="w-3 h-3" />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* 2. Color & Actions */}
                    <div className="flex items-center justify-between bg-white rounded-xl p-2 px-4 shadow-lg">
                        <div className="flex items-center gap-3">
                            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Theme</span>
                            <div className="flex gap-2">
                                {colors.map(c => (
                                    <button
                                        key={c.name}
                                        onClick={() => setSelectedColor(c.hex)}
                                        title={c.name}
                                        className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${selectedColor === c.hex ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                                        style={{ backgroundColor: c.hex }}
                                    />
                                ))}
                            </div>
                        </div>

                        <div className="h-8 w-px bg-gray-200 mx-2"></div>

                        <div className="flex gap-2">
                            <button onClick={handlePrint} className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-900 text-white rounded-lg text-xs font-medium hover:bg-gray-800 transition-colors shadow-sm">
                                <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                            </button>
                            <button onClick={handleDownload} className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-gray-700 border border-gray-200 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors shadow-sm">
                                <Download className="w-3.5 h-3.5" /> Backup
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-auto w-full flex justify-center pb-10">
                    <div
                        id="resume-preview-container"
                        className={`bg-white w-[210mm] min-h-[297mm] shadow-2xl text-gray-900 transform scale-[0.85] origin-top transition-all duration-300
                        ${selectedTemplate === 'modern' ? 'font-sans' : selectedTemplate === 'minimal' ? 'font-sans' : 'font-serif'}
                        ${selectedTemplate === 'modern' ? 'grid grid-cols-[30%_70%]' : 'p-[15mm]'}
                         /* Modern template handles its own padding in children */
                        `}
                    >
                        {/* ---------------- MODERN LAYOUT STRATEGY ---------------- */}
                        {selectedTemplate === 'modern' ? (
                            <>
                                {/* Sidebar (Left) */}
                                <div className="text-white p-8 space-y-8" style={{ backgroundColor: selectedColor }}>
                                    {/* Header Info */}
                                    <div className="space-y-4">
                                        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl font-bold">
                                            {resumeData.personalInfo.fullName.charAt(0)}
                                        </div>
                                        <h1 className="text-2xl font-bold text-center leading-tight">{resumeData.personalInfo.fullName}</h1>
                                        <div className="text-sm space-y-2 opacity-90 text-center">
                                            <div className="flex flex-col gap-1">
                                                <span>{resumeData.personalInfo.email}</span>
                                                <span>{resumeData.personalInfo.phone}</span>
                                                <span>{resumeData.personalInfo.location}</span>
                                            </div>
                                            {resumeData.personalInfo.linkedin && (
                                                <div className="pt-2 text-xs border-t border-white/20 mt-2 break-all">
                                                    {resumeData.personalInfo.linkedin}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Skills Sidebar */}
                                    {resumeData.skills && (
                                        <div>
                                            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-white/30 pb-1 mb-3 opacity-80">Skills</h3>
                                            <div className="space-y-4">
                                                {resumeData.skills.technical?.length > 0 && (
                                                    <div>
                                                        <div className="text-xs font-semibold mb-1 opacity-90">Technical</div>
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {resumeData.skills.technical.map((s, i) => (
                                                                <span key={i} className="bg-white/10 px-2 py-0.5 rounded text-[10px]">{s}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                                {resumeData.skills.soft?.length > 0 && (
                                                    <div>
                                                        <div className="text-xs font-semibold mb-1 opacity-90">Soft Skills</div>
                                                        <div className="flex flex-wrap gap-1.5">
                                                            {resumeData.skills.soft.map((s, i) => (
                                                                <span key={i} className="bg-white/10 px-2 py-0.5 rounded text-[10px]">{s}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Education Sidebar (optional placement) */}
                                    {resumeData.education.length > 0 && (
                                        <div>
                                            <h3 className="text-xs font-bold uppercase tracking-widest border-b border-white/30 pb-1 mb-3 opacity-80">Education</h3>
                                            <div className="space-y-3">
                                                {resumeData.education.map((edu, index) => (
                                                    <div key={index} className="text-sm">
                                                        <div className="font-bold">{edu.school}</div>
                                                        <div className="opacity-80 text-xs">{edu.degree}</div>
                                                        <div className="opacity-60 text-[10px]">{edu.year}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Main Content (Right) */}
                                <div className="p-8 space-y-6 bg-white">
                                    {/* Summary */}
                                    {resumeData.summary && (
                                        <div>
                                            <h2 className="text-lg font-bold uppercase tracking-wider mb-2" style={{ color: selectedColor }}>Profile</h2>
                                            <p className="text-sm text-gray-700 leading-relaxed">{resumeData.summary}</p>
                                        </div>
                                    )}

                                    {/* Experience */}
                                    {resumeData.experience.length > 0 && (
                                        <div>
                                            <h2 className="text-lg font-bold uppercase tracking-wider mb-3" style={{ color: selectedColor }}>Experience</h2>
                                            <div className="space-y-5">
                                                {resumeData.experience.map((exp, index) => (
                                                    <div key={index} className="relative pl-4 border-l-2 border-gray-100">
                                                        <div className="flex justify-between items-baseline">
                                                            <h3 className="font-bold text-gray-900 text-base">{exp.role}</h3>
                                                            <span className="text-xs font-medium text-gray-500">{exp.duration}</span>
                                                        </div>
                                                        <div className="text-sm font-medium mb-1" style={{ color: selectedColor }}>{exp.company}</div>
                                                        <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Projects */}
                                    {resumeData.projects && resumeData.projects.length > 0 && (
                                        <div>
                                            <h2 className="text-lg font-bold uppercase tracking-wider mb-3" style={{ color: selectedColor }}>Projects</h2>
                                            <div className="grid grid-cols-1 gap-4">
                                                {resumeData.projects.map((proj, index) => (
                                                    <div key={index} className="bg-gray-50 p-3 rounded border border-gray-100">
                                                        <div className="flex justify-between items-baseline mb-1">
                                                            <h3 className="font-bold text-gray-900">{proj.name}</h3>
                                                            <div className="flex gap-2">
                                                                {proj.liveUrl && <span className="text-[10px] font-bold uppercase flex items-center gap-1" style={{ color: selectedColor }}>Live</span>}
                                                                {proj.githubUrl && <span className="text-[10px] font-bold uppercase text-gray-500 flex items-center gap-1">Code</span>}
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-gray-700 mt-1 mb-2 leading-relaxed">{proj.description}</p>
                                                        {proj.techStack && (
                                                            <div className="flex flex-wrap gap-1">
                                                                {proj.techStack.map((t, i) => (
                                                                    <span key={i} className="text-[10px] px-1.5 py-0.5 bg-white border border-gray-200 rounded text-gray-600">{t}</span>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        ) : (
                            /* ---------------- CLASSIC & MINIMAL LAYOUT STRATEGY ---------------- */
                            <>
                                {/* Resume Header */}
                                <div className={`mb-6 pb-4 ${selectedTemplate === 'minimal' ? 'border-b border-gray-200 text-center' : 'border-b-2 text-center'}`} style={{ borderColor: selectedTemplate === 'classic' ? selectedColor : undefined }}>
                                    <h1 className="text-3xl font-bold uppercase tracking-wide text-gray-900" style={{ color: selectedTemplate === 'classic' ? selectedColor : '#1a1a1a' }}>
                                        {resumeData.personalInfo.fullName || 'YOUR NAME'}
                                    </h1>
                                    <div className="mt-2 text-sm text-gray-600 flex flex-wrap justify-center gap-3">
                                        {resumeData.personalInfo.email && <span>{resumeData.personalInfo.email}</span>}
                                        {resumeData.personalInfo.phone && <span>• {resumeData.personalInfo.phone}</span>}
                                        {resumeData.personalInfo.location && <span>• {resumeData.personalInfo.location}</span>}
                                    </div>
                                    <div className="mt-1 text-sm font-medium" style={{ color: selectedColor }}>
                                        {resumeData.personalInfo.linkedin}
                                    </div>
                                </div>

                                {/* Resume Body */}
                                <div className="space-y-6">
                                    {/* Summary */}
                                    {resumeData.summary && (
                                        <div>
                                            <h2 className="text-sm font-bold uppercase tracking-wider mb-2 border-b pb-1" style={{ color: selectedColor, borderColor: selectedTemplate === 'minimal' ? 'transparent' : '#eee' }}>Summary</h2>
                                            <p className="text-sm text-gray-800 leading-relaxed">{resumeData.summary}</p>
                                        </div>
                                    )}

                                    {/* Experience */}
                                    {resumeData.experience.length > 0 && (
                                        <div>
                                            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: selectedColor, borderColor: selectedTemplate === 'minimal' ? 'transparent' : '#eee' }}>Experience</h2>
                                            <div className="space-y-4">
                                                {resumeData.experience.map((exp, index) => (
                                                    <div key={index}>
                                                        <div className="flex justify-between items-baseline">
                                                            <h3 className="font-bold text-gray-900">{exp.role}</h3>
                                                            <span className="text-xs font-medium text-gray-500">{exp.duration}</span>
                                                        </div>
                                                        <div className="text-sm font-medium mb-1" style={{ color: selectedColor }}>{exp.company}</div>
                                                        <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{exp.description}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Projects */}
                                    {resumeData.projects && resumeData.projects.length > 0 && (
                                        <div>
                                            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: selectedColor, borderColor: selectedTemplate === 'minimal' ? 'transparent' : '#eee' }}>Projects</h2>
                                            <div className="space-y-4">
                                                {resumeData.projects.map((proj, index) => (
                                                    <div key={index}>
                                                        <div className="flex justify-between items-baseline">
                                                            <h3 className="font-bold text-gray-900">{proj.name}</h3>
                                                            <div className="flex gap-2">
                                                                {proj.liveUrl && <span className="text-xs font-medium" style={{ color: selectedColor }}>Live</span>}
                                                                {proj.githubUrl && <span className="text-xs font-medium text-gray-600">Code</span>}
                                                            </div>
                                                        </div>
                                                        <p className="text-sm text-gray-700 mt-1 whitespace-pre-wrap">{proj.description}</p>
                                                        {proj.techStack && (
                                                            <div className="flex flex-wrap gap-1 mt-1">
                                                                {proj.techStack.map((t, i) => (
                                                                    <span key={i} className="text-[10px] text-gray-500 bg-gray-100 px-1 rounded">{t}</span>
                                                                ))}
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Education */}
                                    {resumeData.education.length > 0 && (
                                        <div>
                                            <h2 className="text-sm font-bold uppercase tracking-wider mb-3 border-b pb-1" style={{ color: selectedColor, borderColor: selectedTemplate === 'minimal' ? 'transparent' : '#eee' }}>Education</h2>
                                            <div className="space-y-2">
                                                {resumeData.education.map((edu, index) => (
                                                    <div key={index}>
                                                        <div className="flex justify-between items-baseline">
                                                            <h3 className="font-bold text-gray-900">{edu.school}</h3>
                                                            <span className="text-xs font-medium text-gray-500">{edu.year}</span>
                                                        </div>
                                                        <p className="text-sm text-gray-700">{edu.degree}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}

                                    {/* Skills (Unified List for Classic/Minimal) */}
                                    {resumeData.skills && (
                                        <div>
                                            <h2 className="text-sm font-bold uppercase tracking-wider mb-2 border-b pb-1" style={{ color: selectedColor, borderColor: selectedTemplate === 'minimal' ? 'transparent' : '#eee' }}>Skills</h2>
                                            <div className="flex flex-wrap gap-2">
                                                {[...(resumeData.skills.technical || []), ...(resumeData.skills.soft || []), ...(resumeData.skills.tools || [])].map((skill, index) => (
                                                    <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium">
                                                        {skill}
                                                    </span>
                                                ))}
                                                {/* Fallback */}
                                                {typeof resumeData.skills === 'string' && <span className="text-sm">{resumeData.skills}</span>}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </>
                        )}
                        {/* ---------------- END LAYOUT LOGIC ---------------- */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResumeBuilder;
