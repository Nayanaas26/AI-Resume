// MOCK LOCALSTORAGE
global.localStorage = {
    store: {},
    getItem: function (key) { return this.store[key] || null; },
    setItem: function (key, value) { this.store[key] = value.toString(); },
    clear: function () { this.store = {}; }
};

console.log("🚀 Starting Checklist & Guard Logic Verification (Dependency-Free)...\n");

const CHECKLIST_KEY = 'prp_test_checklist';

// REPLICATING COMPONENT LOGIC
function getPassedCount() {
    const saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}');
    return Object.values(saved).filter(Boolean).length;
}

function toggleCheck(id) {
    const saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY) || '{}');
    saved[id] = !saved[id];
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(saved));
}

function isShipLocked() {
    return getPassedCount() < 10;
}

// TEST 1: Initial State
console.log("Test 1: Initial Lock State");
localStorage.clear();
if (isShipLocked()) {
    console.log("✅ PASS: Ship is LOCKED by default (0/10).");
} else {
    console.error("❌ FAIL: Ship is UNLOCKED initially.");
}

// TEST 2: Persistence & Progress
console.log("\nTest 2: Persistence & Partial Progress");
// Check 5 items
['t1', 't2', 't3', 't4', 't5'].forEach(id => toggleCheck(id));

const count = getPassedCount();
if (count === 5 && isShipLocked()) {
    console.log("✅ PASS: 5 items checked, state persisted, Ship still LOCKED.");
} else {
    console.error(`❌ FAIL: Count: ${count}, Locked: ${isShipLocked()}`);
}

// TEST 3: Unlock State
console.log("\nTest 3: Unlock State");
// Check remaining 5
['t6', 't7', 't8', 't9', 't10'].forEach(id => toggleCheck(id));

const finalCount = getPassedCount();
if (finalCount === 10 && !isShipLocked()) {
    console.log("✅ PASS: 10/10 items checked, Ship is UNLOCKED.");
} else {
    console.error(`❌ FAIL: Count: ${finalCount}, Locked: ${isShipLocked()}`);
}

// TEST 4: Reset Logic
console.log("\nTest 4: Reset Logic");
localStorage.setItem(CHECKLIST_KEY, JSON.stringify({})); // Simulate clearing
if (isShipLocked() && getPassedCount() === 0) {
    console.log("✅ PASS: Checklist reset, Ship re-LOCKED.");
} else {
    console.error("❌ FAIL: Reset failed.");
}

console.log("\n🏁 Logic Verification Complete.");
