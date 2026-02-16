export const calculateScore = (data) => {
    let score = 0;
    const feedback = [];
    const improvements = [];

    // 1. Name provided (+10)
    if (data.personalInfo.fullName?.trim()) {
        score += 10;
    } else {
        improvements.push("Add your full name (+10)");
    }

    // 2. Email provided (+10)
    if (data.personalInfo.email?.trim()) {
        score += 10;
    } else {
        improvements.push("Add a professional email (+10)");
    }

    // 3. Summary > 50 chars (+10)
    if (data.summary?.trim().length > 50) {
        score += 10;
    } else {
        improvements.push("Expand summary to >50 characters (+10)");
    }

    // 4. At least 1 experience entry with bullets (+15)
    if (data.experience?.length > 0 && data.experience.some(exp => exp.description?.trim())) {
        score += 15;
    } else {
        improvements.push("Add at least 1 experience entry with description (+15)");
    }

    // 5. At least 1 education entry (+10)
    if (data.education?.length > 0) {
        score += 10;
    } else {
        improvements.push("Add education details (+10)");
    }

    // 6. At least 5 skills added (+10)
    let skillsCount = 0;
    if (typeof data.skills === 'object') {
        skillsCount = (data.skills.technical?.length || 0) + (data.skills.soft?.length || 0) + (data.skills.tools?.length || 0);
    } else if (typeof data.skills === 'string') {
        skillsCount = data.skills.split(',').filter(s => s.trim()).length;
    }

    if (skillsCount >= 5) {
        score += 10;
    } else {
        improvements.push(`Add more skills (currently ${skillsCount}/5) (+10)`);
    }

    // 7. At least 1 project added (+10)
    if (data.projects?.length > 0) {
        score += 10;
    } else {
        improvements.push("Add at least 1 project (+10)");
    }

    // 8. Phone provided (+5)
    if (data.personalInfo.phone?.trim()) {
        score += 5;
    } else {
        improvements.push("Add phone number (+5)");
    }

    // 9. LinkedIn provided (+5)
    // We check the 'linkedin' field for any LinkedIn URL
    if (data.personalInfo.linkedin?.toLowerCase().includes('linkedin')) {
        score += 5;
    } else {
        improvements.push("Add LinkedIn profile URL (+5)");
    }

    // 10. GitHub provided (+5)
    // Check projects or linkedin field for github link
    const hasGithubInProjects = data.projects?.some(p => p.githubUrl?.toLowerCase().includes('github') || p.link?.toLowerCase().includes('github'));
    const hasGithubInProfile = data.personalInfo.linkedin?.toLowerCase().includes('github'); // Sometimes users put it here

    if (hasGithubInProjects || hasGithubInProfile) {
        score += 5;
    } else {
        improvements.push("Add a GitHub link in profile or projects (+5)");
    }

    // 11. Summary contains action verbs (+10)
    const actionVerbs = ['led', 'built', 'designed', 'improved', 'developed', 'managed', 'created', 'implemented', 'orchestrated', 'engineered'];
    const summaryLower = data.summary?.toLowerCase() || '';
    if (actionVerbs.some(verb => summaryLower.includes(verb))) {
        score += 10;
    } else {
        improvements.push("Use action verbs in summary (e.g., 'Built', 'Led') (+10)");
    }

    return {
        score: Math.min(score, 100),
        feedback, // Legacy support if needed
        improvements: improvements
    };
};
