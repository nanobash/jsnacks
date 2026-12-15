import test from "node:test";
import assert from "node:assert/strict";
import * as _ from "../src/index.js";

test("sort orders numbers numerically, in either direction", () => {
	assert.deepEqual(_.sort([10, 9, 1]), [1, 9, 10]);
	assert.deepEqual(_.sort([10, 9, 1], "desc"), [10, 9, 1]);
	assert.deepEqual(_.sort(["b", "a"]), ["a", "b"]);
	assert.deepEqual(_.sort(["a", "b"], "desc"), ["b", "a"]);
	assert.throws(() => _.sort([1], "up"), RangeError);
});

test("difference, intersection and union", () => {
	assert.deepEqual(_.difference([1, 2, 3], [2]), [1, 3]);
	assert.deepEqual(_.intersection([1, 2, 3], [2, 3, 4]), [2, 3]);
	assert.deepEqual(_.union([1, 2], [2, 3], [3, 4]), [1, 2, 3, 4]);
	assert.deepEqual(_.union(), []);
});

test("distinct, duplicates and singles", () => {
	const array = [1, 1, 2, 3, 3, 3];

	assert.deepEqual(_.distinct(array), [1, 2, 3]);
	assert.deepEqual(_.duplicates(array), [1, 3]);
	assert.deepEqual(_.singles(array), [2]);
});

test("contains compares strictly", () => {
	assert.equal(_.contains(["1"], "1"), true);
	assert.equal(_.contains([1], "1"), false);
	assert.equal(_.contains([NaN], NaN), true);
});

test("first and last", () => {
	assert.deepEqual(_.first([1, 2, 3]), [1]);
	assert.deepEqual(_.first([1, 2, 3], 2), [1, 2]);
	assert.deepEqual(_.last([1, 2, 3]), [3]);
	assert.deepEqual(_.last([1, 2, 3], 2), [2, 3]);
	assert.deepEqual(_.last([1, 2, 3], 0), []);
	assert.deepEqual(_.last([1, 2], 9), [1, 2]);
	assert.throws(() => _.first([1], -1), RangeError);
});

test("slice", () => {
	assert.deepEqual(_.slice([1, 2, 3, 4], 1, 3), [2, 3]);
	assert.deepEqual(_.slice([1, 2, 3, 4], 2), [3, 4]);
});

test("shuffle keeps every element, duplicates included", () => {
	assert.deepEqual(_.shuffle([1, 1]), [1, 1]);
	assert.deepEqual(_.shuffle([3, 1, 2, 1]).sort(), [1, 1, 2, 3]);
	assert.deepEqual(_.shuffle([]), []);
});

test("shuffle can produce every order", () => {
	const seen = new Set();
	for (let i = 0; i < 1000; i++) seen.add(_.shuffle([1, 2, 3]).join(""));

	assert.equal(seen.size, 6);
});

test("sample picks distinct positions and stops at the array's length", () => {
	assert.equal(_.sample([1, 2, 3]).length, 1);
	assert.equal(new Set(_.sample([1, 2, 3, 4], 3)).size, 3);
	assert.equal(_.sample([1, 2], 5).length, 2);
	assert.deepEqual(_.sample([]), []);
});

test("range", () => {
	assert.deepEqual(_.range(0, 3), [0, 1, 2]);
	assert.deepEqual(_.range(0, 10, 4), [0, 4, 8]);
	assert.deepEqual(_.range(3, 0, -1), [3, 2, 1]);
	assert.deepEqual(_.range(3, 0), []);
	assert.throws(() => _.range(0, 3, 0), RangeError);
	assert.throws(() => _.range(0, Infinity), RangeError);
});

test("no array function changes its input", () => {
	const calls = {
		sort: [], difference: [[1]], intersection: [[1]], union: [[1]], distinct: [], duplicates: [], singles: [],
		contains: [1], first: [2], last: [2], slice: [0, 1], shuffle: [], sample: [2], min: [], max: [],
	};

	for (const [name, args] of Object.entries(calls)) {
		const input = Object.freeze([3, 1, 2, 1]);
		_[name](input, ...args);
		assert.throws(() => _[name]("nope", ...args), TypeError, name);
	}
});
