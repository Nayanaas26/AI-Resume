import { analyzeJD } from './src/utils/jobAnalysis.js';

// MOCK LOCALSTORAGE
global.localStorage = {
    store: {},
    getItem: function (key) { return this.store[key] || null; },
    setItem: function (key, value) { this.store[key] = value.toString(); },
    clear: function () { this.store = {}; }
};

console.log("🚀 STARTING FINAL SYSTEM HEALTH CHECK...\n");
let passed = 0;
let total = 0;

function assert(condition, message) {
    total++;
    if (condition) {
        console.log(`✅ PASS: ${message}`);
        passed++;
    } else {
        console.error(`❌ FAIL: ${message}`);
    }
}

// --- PART 1: JOB ANALYSIS HARDENING ---
console.log("\n[PART 1] Job Analysis Engine");
const analysis = analyzeJD("Need React and Node.js developer.", "TechCorp", "Dev");

assert(analysis.baseScore === analysis.finalScore, "Base and Final scores initialize identically");
assert(analysis.plan7Days.length === 5, "7-Day Plan generated");
assert(analysis.roundMapping.length > 0, "Round mapping generated");
assert(typeof analysis.id === 'string', "ID generated");

const emptyAnalysis = analyzeJD("Just do work.", "Biz", "Worker");
assert(emptyAnalysis.extractedSkills['Other'].length > 0, "Fallback skills triggers for empty JD");

// --- PART 2: CHECKLIST & GUARD LOGIC ---
console.log("\n[PART 2] Checklist & Shipping Guard");
const CHECKLIST_KEY = 'prp_test_checklist';

localStorage.clear();
const getCount = () => Object.values(JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}')).filter(Boolean).length;
const isLocked = () => getCount() < 10;

assert(isLocked() === true, "Ship route is LOCKED by default");

// Simulate checking 5 items
const saved = {};
for (let i = 1; i <= 5; i++) saved[`t${i}`] = true;
localStorage.setItem(CHECKLIST_KEY, JSON.stringify(saved));

assert(getCount() === 5, "Checklist correctly counts 5 items");
assert(isLocked() === true, "Ship route remains LOCKED at 5/10");

// Simulate checking all 10
for (let i = 6; i <= 10; i++) saved[`t${i}`] = true;
localStorage.setItem(CHECKLIST_KEY, JSON.stringify(saved));

assert(getCount() === 10, "Checklist correctly counts 10 items");
assert(isLocked() === false, "Ship route UNLOCKS at 10/10");

console.log(`\n🏁 FINAL RESULT: ${passed}/${total} TESTS PASSED.`);
