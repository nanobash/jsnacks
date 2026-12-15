"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// Checks that the 2014 files still load, until the rebuilt modules replace them.
for (const file of ["CP.js", "CP_min.js"]) {
	test(`${file} loads in a browser-like page and defines CP`, () => {
		const page = { console: { log() {} }, alert() {} };
		page.window = page;
		vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", file), "utf8"), page);

		assert.equal(page.CP.version, "1.0");
		assert.equal(page.CP.capitalize("hELLO"), "Hello");
	});
}
