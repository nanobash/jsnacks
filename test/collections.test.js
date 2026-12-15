import test from "node:test";
import assert from "node:assert/strict";
import * as _ from "../src/index.js";

test("isEmpty works on arrays, objects and strings", () => {
	for (const empty of [[], {}, ""]) assert.equal(_.isEmpty(empty), true);
	for (const full of [[0], { a: 1 }, " "]) assert.equal(_.isEmpty(full), false);
	assert.throws(() => _.isEmpty(5), TypeError);
});

test("each passes value, key and collection", () => {
	const calls = [];
	const array = ["a", "b"];
	const object = { x: 1 };

	_.each(array, (...args) => calls.push(args));
	_.each(object, (...args) => calls.push(args));

	assert.deepEqual(calls, [["a", 0, array], ["b", 1, array], [1, "x", object]]);
});

test("eachWithNeighbors passes undefined beyond either end", () => {
	const calls = [];
	_.eachWithNeighbors(["a", "b", "c"], (...args) => calls.push(args.slice(0, 4)));

	assert.deepEqual(calls, [
		[undefined, "a", "b", 0],
		["a", "b", "c", 1],
		["b", "c", undefined, 2],
	]);
});

test("map and filter accept arrays and objects, and return arrays", () => {
	assert.deepEqual(_.map([1, 2], (n) => n * 2), [2, 4]);
	assert.deepEqual(_.map({ a: 1, b: 2 }, (n, key) => key + n), ["a1", "b2"]);
	assert.deepEqual(_.filter([1, 2, 3], (n) => n > 1), [2, 3]);
	assert.deepEqual(_.filter({ a: 1, b: 2 }, (n) => n > 1), [2]);
});

test("some and every accept arrays and objects", () => {
	assert.equal(_.some([1, 2], (n) => n > 1), true);
	assert.equal(_.some([], () => true), false);
	assert.equal(_.every({ a: 1, b: 2 }, (n) => n > 1), false);
	assert.equal(_.every([], () => false), true);
});

test("collection functions reject anything that is not a collection or a callback", () => {
	for (const name of ["each", "eachWithNeighbors", "map", "filter", "some", "every"]) {
		assert.throws(() => _[name](5, () => {}), TypeError, name);
		assert.throws(() => _[name]([1], "nope"), TypeError, name);
	}
});

test("keys, values, get, invert and merge", () => {
	assert.deepEqual(_.keys({ a: 1, b: 2 }), ["a", "b"]);
	assert.deepEqual(_.values({ a: 1, b: 2 }), [1, 2]);
	assert.equal(_.get({ a: 1 }, "a"), 1);
	assert.equal(_.get({ a: 1 }, "toString"), undefined, "inherited keys are ignored");
	assert.deepEqual(_.invert({ a: "x", b: "y" }), { x: "a", y: "b" });
	assert.deepEqual(_.merge({ a: 1, b: 1 }, { b: 2 }), { a: 1, b: 2 });
});

test("merge and clone do not let a __proto__ key change the prototype", () => {
	const hostile = JSON.parse('{"__proto__": {"admin": true}}');

	assert.equal(_.merge({}, hostile).admin, undefined);
	assert.equal(_.clone(hostile).admin, undefined);
	assert.equal({}.admin, undefined);
});

test("isEqual compares deeply", () => {
	const equal = [
		[{ a: 1, b: 1 }, { b: 1, a: 1 }],
		[{ a: { x: [1, 2] } }, { a: { x: [1, 2] } }],
		[[NaN], [NaN]],
		[0, -0],
		[new Date(5), new Date(5)],
		[/a/g, /a/g],
	];
	const different = [
		[{ a: 1 }, { a: 1, b: 2 }],
		[{ a: 1, b: 2 }, { a: 1 }],
		[{ a: 1 }, { a: "1" }],
		[{ a: { x: 1 } }, { a: { x: 2 } }],
		[{ a: undefined }, { b: undefined }],
		[[1, 2], [2, 1]],
		[[], {}],
		[{}, null],
		[new Date(5), new Date(6)],
		[/a/g, /a/i],
		[new Map([[1, 1]]), new Map([[2, 2]])],
	];

	for (const [a, b] of equal) assert.equal(_.isEqual(a, b), true);
	for (const [a, b] of different) {
		assert.equal(_.isEqual(a, b), false);
		assert.equal(_.isEqual(b, a), false);
	}
});

test("isEqual handles circular references", () => {
	const a = { n: 1 };
	const b = { n: 1 };
	a.self = a;
	b.self = b;
	assert.equal(_.isEqual(a, b), true);

	b.n = 2;
	assert.equal(_.isEqual(a, b), false);
});

test("clone copies nested arrays, objects, dates and regexps", () => {
	const fn = () => {};
	const original = { list: [1, { x: 1 }], when: new Date(5), re: /a/g, fn };
	const copy = _.clone(original);

	assert.deepEqual(copy, original);
	assert.notEqual(copy.list, original.list);
	assert.notEqual(copy.list[1], original.list[1]);
	assert.notEqual(copy.when, original.when);
	assert.notEqual(copy.re, original.re);
	assert.equal(copy.fn, fn);
});

test("clone handles circular references", () => {
	const original = { items: [] };
	original.items.push(original);
	const copy = _.clone(original);

	assert.notEqual(copy, original);
	assert.equal(copy.items[0], copy);
});
