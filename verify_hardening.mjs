import { analyzeJD } from './src/utils/jobAnalysis.js';

console.log("🚀 Starting Hardening Verification...\n");

// TEST 1: Fallback Logic (Zero Skills Interception)
console.log("Test 1: Fallback Logic (Empty JD)");
const resultEmpty = analyzeJD("We need a hard worker with good attitude.", "StartupInc", "Generalist");
if (resultEmpty.extractedSkills['Other'] && resultEmpty.extractedSkills['Other'].includes('Communication')) {
    console.log("✅ PASS: Fallback skills populated correctly.");
} else {
    console.error("❌ FAIL: Fallback skills missing.", resultEmpty.extractedSkills);
}

// TEST 2: Strict Schema Check
console.log("\nTest 2: Schema Integrity");
const resultNormal = analyzeJD("Must know React, Node.js, and SQL.", "TechCorp", "Dev");
const requiredKeys = ['baseScore', 'finalScore', 'plan7Days', 'roundMapping', 'skillConfidenceMap'];
const missingKeys = requiredKeys.filter(k => !Object.keys(resultNormal).includes(k));

if (missingKeys.length === 0) {
    console.log("✅ PASS: All new schema fields present (baseScore, finalScore, plan7Days, roundMapping).");
} else {
    console.error("❌ FAIL: Missing keys:", missingKeys);
}

// TEST 3: Scoring Stability
console.log("\nTest 3: Scoring Logic");
const scoreDiff = resultNormal.finalScore - resultNormal.baseScore;
if (scoreDiff === 0 && resultNormal.baseScore > 0) {
    console.log(`✅ PASS: baseScore and finalScore initialized identically at ${resultNormal.baseScore}.`);
} else {
    console.error(`❌ FAIL: Score mismatch. Base: ${resultNormal.baseScore}, Final: ${resultNormal.finalScore}`);
}

// TEST 4: Plan Generation
console.log("\nTest 4: Plan Generation");
if (resultNormal.plan7Days.length === 5 && resultNormal.plan7Days[0].tasks.length > 0) {
    console.log("✅ PASS: 7-Day Plan generated with tasks.");
} else {
    console.error("❌ FAIL: Invalid plan structure.", resultNormal.plan7Days);
}

console.log("\n🏁 Verification Complete.");
