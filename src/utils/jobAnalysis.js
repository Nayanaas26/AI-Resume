export const SKILL_CATEGORIES = {
    'Core CS': ['DSA', 'OOP', 'DBMS', 'OS', 'Networks', 'System Design', 'Algorithms', 'Data Structures'],
    'Languages': ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'C#', 'Go', 'Ruby', 'Swift', 'Kotlin', 'PHP', 'Rust'],
    'Web': ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL', 'HTML', 'CSS', 'Tailwind', 'Redux', 'Vue', 'Angular'],
    'Data': ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'NoSQL', 'Cassandra', 'Elasticsearch'],
    'Cloud/DevOps': ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Jenkins', 'Terraform'],
    'Testing': ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest', 'Jest', 'Mocha']
};

// Heuristic Data
const ENTERPRISE_COMPANIES = ['Google', 'Microsoft', 'Amazon', 'Apple', 'Meta', 'Netflix', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'Capgemini', 'IBM', 'Oracle', 'Cisco', 'Adobe', 'Salesforce', 'SAP', 'Intel', 'Samsung', 'Uber', 'Airbnb', 'Flipkart', 'Walmart'];
const STARTUP_KEYWORDS = ['Startup', 'Stealth', 'Series A', 'Series B', 'Early Stage', 'Fast-paced'];

export const getCompanyProfile = (company, jdText = '') => {
    let type = 'Startup'; // Default
    let size = 'Small (<50)';
    let focus = 'Speed & Execution';

    const companyLower = (company || '').toLowerCase();
    const jdLower = (jdText || '').toLowerCase();

    // Check for Enterprise
    if (ENTERPRISE_COMPANIES.some(c => companyLower.includes(c.toLowerCase()))) {
        type = 'Enterprise';
        size = 'Large (10,000+)';
        focus = 'Scale & Fundamentals';
    }
    // Heuristic: If "corporation", "ltd", "inc" often mid-size to large if not in enterprise list
    else if (companyLower.includes('ltd') || companyLower.includes('inc') || companyLower.includes('corp')) {
        type = 'Mid-Size';
        size = 'Medium (200-1000)';
        focus = 'Stability & Process';
    }

    if (STARTUP_KEYWORDS.some(k => jdLower.includes(k.toLowerCase()))) {
        type = 'Startup';
        size = 'Early Stage (<50)';
        focus = 'Ownership & Product';
    }

    return { name: company, type, size, focus };
};

export const generateRoundFlow = (companyType, skills) => {
    const isEnterprise = companyType === 'Enterprise';
    const hasDSA = (skills['Core CS'] || []).includes('DSA');

    if (isEnterprise) {
        return [
            { id: 1, name: 'Online Assessment', desc: 'Aptitude + Core DSA (Medium/Hard)', note: 'Filters 80% candidates. Speed is key.' },
            { id: 2, name: 'Technical Round 1', desc: 'DSA & Problem Solving', note: 'Focus on optimization & edge cases.' },
            { id: 3, name: 'Technical Round 2', desc: 'System Design / LLD', note: 'Scalability & Object Oriented Design.' },
            { id: 4, name: 'Managerial / HR', desc: 'Behavioral & Fit', note: 'STAR method answers required.' }
        ];
    } else {
        // Startup / Mid-size
        return [
            { id: 1, name: 'Screening / Task', desc: 'Take-home assignment or Machine Coding', note: 'Prove you can build things.' },
            { id: 2, name: 'Technical Discussion', desc: 'Project Deep Dive + Live Coding', note: 'Why did you choose this stack?' },
            { id: 3, name: 'Culture Fit', desc: 'Founder/CTO Round', note: 'Passion & Ownership mindset.' }
        ];
    }
};

export const analyzeJD = (jdText, company, role) => {
    const extractedSkills = {};
    let totalSkillsFound = 0;
    let categoriesPresent = 0;

    // 1. Extract Skills
    Object.entries(SKILL_CATEGORIES).forEach(([category, keywords]) => {
        const found = keywords.filter(keyword => {
            const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (keyword === 'C++' || keyword === 'C#') {
                return jdText.toLowerCase().includes(keyword.toLowerCase());
            }
            return new RegExp(`\\b${escaped}\\b`, 'i').test(jdText);
        });

        if (found.length > 0) {
            extractedSkills[category] = found;
            totalSkillsFound += found.length;
            categoriesPresent++;
        }
    });

    // Fallback if no skills found
    if (totalSkillsFound === 0) {
        extractedSkills['Other'] = ['Communication', 'Problem Solving', 'Basic Coding', 'Project Management'];
    }

    // 2. Company Intel & Round Mapping
    const companyProfile = getCompanyProfile(company, jdText);
    const roundMapping = generateRoundFlow(companyProfile.type, extractedSkills);

    // 3. Calculate Base Readiness Score
    let baseScore = 35; // Base score
    baseScore += categoriesPresent * 5; // +5 per category
    if (company && company.trim().length > 1) baseScore += 10;
    if (role && role.trim().length > 1) baseScore += 10;
    if (jdText && jdText.trim().length > 800) baseScore += 10;
    if (companyProfile.type === 'Enterprise') baseScore += 5;

    // Cap at 100
    baseScore = Math.min(baseScore, 100);

    // 4. Generate Checklist
    const checklist = {
        'Round 1: Basics': [
            'Practice quantitative aptitude',
            'Prepare 1-min self introduction'
        ],
        'Round 2: Core Technical': [
            'Revise Data Structures',
            'Practice LeetCode problems',
            ...((extractedSkills['Core CS'] || []).includes('OOP') ? ['Deep dive into OOP concepts'] : [])
        ],
        'Round 3: Advanced': [
            'Prepare project explanations',
            ...((extractedSkills['Web'] || []).includes('React') ? ['Revise React Lifecycle'] : [])
        ],
        'Round 4: Fit': [
            'Research ' + (company || 'the company'),
            'Prepare "Why this role?"'
        ]
    };

    // 5. Generate 7-Day Plan
    const plan7Days = [
        { day: 'Day 1-2', focus: 'Basics & Core CS', tasks: ['Revise OS/DBMS', 'Practice Aptitude'] },
        { day: 'Day 3-4', focus: 'DSA & Coding', tasks: ['Solve 5 Array/String problems', 'Implement standard algorithms'] },
        { day: 'Day 5', focus: 'Projects & Resume', tasks: ['Walkthrough own projects', 'Mock explain architecture'] },
        { day: 'Day 6', focus: 'Mock Interviews', tasks: ['Peer mock interview', 'Review behavioral answers'] },
        { day: 'Day 7', focus: 'Revision', tasks: ['Revise weak areas', 'Rest before D-Day'] }
    ];

    if (extractedSkills['Web']) {
        plan7Days[0].tasks.push('Revise Web concepts (REST, MVC)');
    }
    if (extractedSkills['Data']) {
        plan7Days[1].tasks.push('Practice complex SQL queries');
    }

    // 6. Generate Interview Questions
    const questions = [
        'Tell me about yourself.',
        'Explain your final year project.',
        'What are your strengths and weaknesses?'
    ];

    if ((extractedSkills['Data'] || []).some(s => s.includes('SQL'))) {
        questions.push('Explain the difference between DELETE and TRUNCATE.');
        questions.push('What is indexing?');
    }
    if ((extractedSkills['Web'] || []).includes('React')) {
        questions.push('Explain Virtual DOM.');
        questions.push('What are hooks in React?');
    }
    if ((extractedSkills['Core CS'] || []).includes('OOP')) {
        questions.push('Explain Polymorphism.');
    }
    if ((extractedSkills['Core CS'] || []).includes('DSA')) {
        questions.push('Detect a cycle in a linked list.');
    }

    // Fill up to 10
    const generics = [
        'Explain Process vs Thread.',
        'What is a Deadlock?',
        'Explain TCP vs UDP.',
        'What happens when you type a URL?',
        'Explain ACID properties.'
    ];

    let qIndex = 0;
    while (questions.length < 10 && qIndex < generics.length) {
        questions.push(generics[qIndex++]);
    }

    const now = new Date().toISOString();

    // STRICT SCHEMA RETURN
    return {
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
        company: company || '',
        role: role || '',
        jdText,
        extractedSkills,
        companyProfile,
        roundMapping, // Renamed from roundFlow
        checklist,
        plan7Days, // Renamed from plan
        questions,
        baseScore, // Fixed base
        finalScore: baseScore, // Initially same as base
        skillConfidenceMap: {} // Empty initially
    };
};

export const saveAnalysis = (analysis) => {
    try {
        const existing = JSON.parse(localStorage.getItem('job_analysis_history') || '[]');
        const updated = [analysis, ...existing];
        localStorage.setItem('job_analysis_history', JSON.stringify(updated));
        return true;
    } catch (e) {
        console.error("Failed to save history", e);
        return false;
    }
};

export const getHistory = () => {
    try {
        return JSON.parse(localStorage.getItem('job_analysis_history') || '[]');
    } catch (e) {
        return [];
    }
};

export const updateAnalysisEntry = (updatedEntry) => {
    try {
        const history = getHistory();
        const index = history.findIndex(h => h.id === updatedEntry.id);
        if (index !== -1) {
            history[index] = updatedEntry;
            localStorage.setItem('job_analysis_history', JSON.stringify(history));
            return true;
        }
        return false;
    } catch (e) {
        console.error("Failed to update history", e);
        return false;
    }
};

export const generateExportText = (result) => {
    const { company, role, score, plan, checklist, questions } = result;

    let text = `PLACEMENT READINESS REPORT\n`;
    text += `Role: ${role} at ${company}\n`;
    text += `Readiness Score: ${score}/100\n`;
    text += `Generated on: ${new Date().toLocaleDateString()}\n\n`;

    text += `----------------------------------------\n`;
    text += `7-DAY PREPARATION PLAN\n`;
    text += `----------------------------------------\n`;
    plan.forEach(day => {
        text += `[${day.day}] ${day.focus}\n`;
        day.tasks.forEach(task => text += `  - ${task}\n`);
        text += `\n`;
    });

    text += `----------------------------------------\n`;
    text += `ROUND-WISE CHECKLIST\n`;
    text += `----------------------------------------\n`;
    Object.entries(checklist).forEach(([round, items]) => {
        text += `${round}\n`;
        items.forEach(item => text += `  [ ] ${item}\n`);
        text += `\n`;
    });

    text += `----------------------------------------\n`;
    text += `INTERVIEW QUESTIONS\n`;
    text += `----------------------------------------\n`;
    questions.forEach((q, i) => {
        text += `${i + 1}. ${q}\n`;
    });

    return text;
};
