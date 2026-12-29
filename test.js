// Checks the opening hours
const assert = require("node:assert");
const { isOpen } = require("./middleware/workingHours");

// new Date(year, month, day, hour, minute): month 0 is January
assert.equal(isOpen(new Date(2026, 0, 5, 9, 0)), true); // Monday 9:00
assert.equal(isOpen(new Date(2026, 0, 9, 16, 59)), true); // Friday 16:59
assert.equal(isOpen(new Date(2026, 0, 5, 8, 59)), false); // Monday 8:59
assert.equal(isOpen(new Date(2026, 0, 9, 17, 0)), false); // Friday 17:00
assert.equal(isOpen(new Date(2026, 0, 10, 12, 0)), false); // Saturday
assert.equal(isOpen(new Date(2026, 0, 11, 12, 0)), false); // Sunday
console.log("All working hours checks passed");
