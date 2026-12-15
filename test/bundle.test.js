import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import * as source from "../src/index.js";

const bundle = readFileSync(new URL("../dist/jsnacks.min.js", import.meta.url), "utf8");
const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

test("the bundle defines one global with every function", () => {
	const page = vm.createContext({});
	vm.runInContext(bundle, page);

	const { jsnacks } = page;
	assert.deepEqual(Object.keys(page), ["jsnacks"]);
	assert.deepEqual(Object.keys(jsnacks).sort(), Object.keys(source).sort());
	assert.equal(jsnacks.unescapeHtml(jsnacks.escapeHtml("<b>(1)&</b>")), "<b>(1)&</b>");
});

test("the bundle names the version in package.json", () => {
	assert.ok(bundle.startsWith(`/*! jsnacks ${version} |`));
});
