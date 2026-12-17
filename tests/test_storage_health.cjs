const assert = require("node:assert/strict");
const health = require("../src/storage-health.js");
async function testFormattingAndEstimate() {
  assert.equal(health.formatBytes(0), "0 B");
  assert.equal(health.formatBytes(1024), "1.00 KiB");
  const report = await health.inspectStorage({
    estimate: async () => ({ usage: 25 * 1024 * 1024, quota: 100 * 1024 * 1024 }),
    persisted: async () => true
  });
  assert.equal(report.supported, true);
  assert.equal(report.available, 75 * 1024 * 1024);
  assert.equal(report.usagePercent, 25);
  assert.equal(report.persisted, true);
  assert.match(health.formatReport(report), /Cuota estimada/);
  assert.match(health.formatReport(report), /no prueba agotamiento real/);
}
async function testUnsupportedAndPermissionOutcomes() {
  const unsupported = await health.inspectStorage({});
  assert.equal(unsupported.supported, false);
  assert.match(health.formatReport(unsupported), /no está disponible/);
  const denied = await health.requestPersistence({ persist: async () => false });
  assert.equal(denied.supported, true);
  assert.equal(denied.granted, false);
  const granted = await health.requestPersistence({ persist: async () => true });
  assert.equal(granted.granted, true);
}
(async () => {
  await testFormattingAndEstimate();
  await testUnsupportedAndPermissionOutcomes();
  console.log("PASS storage health: quota estimates, available bytes, persisted state and explicit permission outcomes.");
})().catch((error) => { console.error(error); process.exitCode = 1; });
