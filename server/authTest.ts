import { detectSQLInjection } from './detector';

async function runDemoPipelineTests() {
  console.log('=== AEGIS-SQL SENTINEL: DEMO 5-CASE PIPELINE TESTS ===\n');

  const testCases = [
    { name: '1. Normal non-empty credentials -> ACCESS GRANTED', user: 'alice', pass: 'secret123', expectedBlocked: false },
    { name: '2. SQLi test input in username -> SQL INJECTION DETECTED', user: "admin' OR '1'='1'--", pass: 'secret', expectedBlocked: true },
    { name: '3. SQLi test input in password -> SQL INJECTION DETECTED', user: 'admin', pass: "' UNION SELECT 1,version() --", expectedBlocked: true },
    { name: '4. Normal credentials after previous SQLi alert -> ACCESS GRANTED', user: 'bob', pass: 'securepass', expectedBlocked: false },
    { name: '5. SQLi test input after previous successful result -> SQL INJECTION DETECTED', user: "admin' AND SLEEP(5)--", pass: 'mypass', expectedBlocked: true },
  ];

  let passedCount = 0;

  for (const tc of testCases) {
    const warning = await detectSQLInjection(tc.user, tc.pass);
    const isBlocked = Boolean(warning);

    const passed = isBlocked === tc.expectedBlocked;
    if (passed) {
      passedCount++;
      console.log(`[PASS] ${tc.name}`);
    } else {
      console.log(`[FAIL] ${tc.name}`);
      console.log(`       Expected blocked: ${tc.expectedBlocked}, Received: ${isBlocked}`);
    }
  }

  console.log(`\nTest Results: ${passedCount}/${testCases.length} tests passed successfully.`);
  if (passedCount === testCases.length) {
    console.log('ALL 5 ACADEMIC DEMO TEST CASES PASSED.');
  } else {
    process.exit(1);
  }
}

runDemoPipelineTests().catch((err) => {
  console.error('Test error:', err);
  process.exit(1);
});
