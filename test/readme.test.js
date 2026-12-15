import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as _ from "../src/index.js";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const readme = read("README.md");

// Runs a snippet from the README with every function in scope.
const run = (code) => new Function(...Object.keys(_), `return (${code});`)(...Object.values(_));

test("every example in the README gives the result it shows", () => {
	const rows = [...readme.matchAll(/^\| `(.+?)` \| `(.+?)` \|/gm)];
	assert.ok(rows.length > 40, "the example tables should be found");

	for (const [, example, result] of rows) {
		assert.deepEqual(run(example), run(result), example);
	}
});

test("the README mentions every function", () => {
	for (const name of Object.keys(_)) {
		assert.match(readme, new RegExp(`\`${name}\\b`), name);
	}
});

test("the changelog has an entry for the current version", () => {
	const { version } = JSON.parse(read("package.json"));
	assert.ok(read("CHANGELOG.md").includes(`\n## [${version}]`));
});
