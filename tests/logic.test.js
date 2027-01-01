const assert=require('assert');const L=require('../src/logic.js');
assert.strictEqual(L.lastWorkingDay('2026-12-15',60,0),'2027-02-13');
assert.strictEqual(L.lastWorkingDay('2026-12-15',60,10),'2027-02-03');
assert.strictEqual(L.buyoutEstimate(120000,15),60000);
const p=L.plan({resignation:'2026-12-15',noticeDays:90,leaveAdjust:0,desiredExit:'2027-02-15',monthlyGross:90000,joining:'2027-03-20'});
assert.strictEqual(p.lastWorkingDay,'2027-03-15');assert.strictEqual(p.shortfallDays,28);assert.strictEqual(p.gapToJoining,5);
assert.strictEqual(L.plan({resignation:'bad'}).error,'Enter a valid resignation date.');
const themeHtml=require('fs').readFileSync(__dirname+'/../index.html','utf8');assert.ok(themeHtml.includes('<script src="theme.js"></script>'));assert.ok(themeHtml.includes('aria-pressed'));assert.strictEqual(L.clampNumber(2000000,0,1000000),1000000);assert.strictEqual(L.clampNumber(-5,0,365),0);assert.strictEqual(L.buyoutEstimate(2000000,30),1000000);
console.log('lastday tests passed');
