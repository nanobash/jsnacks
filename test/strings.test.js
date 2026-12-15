import test from "node:test";
import assert from "node:assert/strict";
import * as _ from "../src/index.js";

test("trim, ltrim and rtrim", () => {
	assert.equal(_.trim("  a b \n"), "a b");
	assert.equal(_.ltrim("  a "), "a ");
	assert.equal(_.rtrim(" a  "), " a");
});

test("capitalize", () => {
	assert.equal(_.capitalize("hELLO wORLD"), "Hello world");
	assert.equal(_.capitalize(""), "");
});

test("isPalindrome compares characters exactly", () => {
	for (const yes of ["", "a", "abba", "racecar", "😀a😀"]) assert.equal(_.isPalindrome(yes), true, yes);
	for (const no of ["ab", "Abba"]) assert.equal(_.isPalindrome(no), false, no);
});

test("randomChar stays in range and can return both ends", () => {
	const seen = new Set();
	for (let i = 0; i < 500; i++) seen.add(_.randomChar("a", "c"));

	assert.deepEqual([...seen].sort(), ["a", "b", "c"]);
	assert.equal(_.randomChar("x", "x"), "x");
	assert.throws(() => _.randomChar("z", "a"), RangeError);
	assert.throws(() => _.randomChar("ab", "z"), RangeError);
	assert.throws(() => _.randomChar("", "z"), RangeError);
});

test("escapeHtml and unescapeHtml round-trip", () => {
	const html = `<a href="x" title='y'>(1) & 2</a>`;

	assert.equal(_.escapeHtml("<b>\"'&"), "&lt;b&gt;&quot;&#x27;&amp;");
	assert.equal(_.unescapeHtml(_.escapeHtml(html)), html);
	assert.equal(_.unescapeHtml("&amp;lt;"), "&lt;", "unescapes one level only");
});

test("escapeHtml and unescapeHtml accept a custom entity map", () => {
	const entities = { ..._.htmlEntities, "©": "&copy;", "]": "&#93;" };

	assert.equal(_.escapeHtml("© <]>", entities), "&copy; &lt;&#93;&gt;");
	assert.equal(_.unescapeHtml("&copy; &lt;&#93;&gt;", entities), "© <]>");
	assert.equal(_.escapeHtml("<b>", {}), "<b>");
});

test("toCharCodes writes each character code, padded, in the given base", () => {
	assert.equal(_.toCharCodes("ab", 2), "01100001 01100010");
	assert.equal(_.toCharCodes("ab", 8), "141 142");
	assert.equal(_.toCharCodes("ab", 16), "61 62");
	assert.throws(() => _.toCharCodes("ab", 10), RangeError);
});

test("string functions reject other types", () => {
	for (const name of ["trim", "ltrim", "rtrim", "capitalize", "isPalindrome", "escapeHtml", "unescapeHtml", "toCharCodes"]) {
		assert.throws(() => _[name](5), { name: "TypeError", message: `jsnacks.${name}: expected a string, got a number.` });
	}
});
