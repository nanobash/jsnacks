import test from "node:test";
import assert from "node:assert/strict";
import * as _ from "../src/index.js";

test("isInteger accepts only integer numbers", () => {
	for (const yes of [0, -3, 5.0]) assert.equal(_.isInteger(yes), true);
	for (const no of [1.5, NaN, Infinity, "5", "", null]) assert.equal(_.isInteger(no), false);
});

test("min and max", () => {
	assert.equal(_.min([3, 1, 2]), 1);
	assert.equal(_.max([3, 1, 2]), 3);
	assert.equal(_.min([]), undefined);
	assert.equal(_.max(["a", "c", "b"]), "c");
});

test("isPrime", () => {
	for (const yes of [2, 3, 5, 97, 7919]) assert.equal(_.isPrime(yes), true, String(yes));
	for (const no of [-5, 0, 1, 2.5, 4, 9, 25, 7917, NaN, Infinity]) assert.equal(_.isPrime(no), false, String(no));
});

test("primes lists every prime up to and including the limit", () => {
	assert.deepEqual(_.primes(1), []);
	assert.deepEqual(_.primes(2), [2]);
	assert.deepEqual(_.primes(13), [2, 3, 5, 7, 11, 13]);
	assert.deepEqual(_.primes(1000), Array.from({ length: 1001 }, (_value, i) => i).filter(_.isPrime));
});

test("factorial is exact, and refuses results that would not be", () => {
	assert.equal(_.factorial(0), 1);
	assert.equal(_.factorial(5), 120);
	assert.equal(_.factorial(18), 6402373705728000);
	for (const bad of [19, -1, 1.5]) assert.throws(() => _.factorial(bad), RangeError);
});

test("isFactorial", () => {
	for (const yes of [1, 2, 6, 24, 120]) assert.equal(_.isFactorial(yes), true, String(yes));
	for (const no of [0, 3, 5, -1, 2.5]) assert.equal(_.isFactorial(no), false, String(no));
});

test("fibonacci returns the first n numbers of the sequence", () => {
	assert.deepEqual(_.fibonacci(0), []);
	assert.deepEqual(_.fibonacci(8), [0, 1, 1, 2, 3, 5, 8, 13]);
	assert.equal(_.fibonacci(79).at(-1), 8944394323791464);
	assert.throws(() => _.fibonacci(80), RangeError);
});

test("isFibonacci", () => {
	for (const yes of [0, 1, 2, 3, 5, 8, 144]) assert.equal(_.isFibonacci(yes), true, String(yes));
	for (const no of [4, 6, -1, 2.5]) assert.equal(_.isFibonacci(no), false, String(no));
});

test("random returns integers from min up to, but not including, max", () => {
	const seen = new Set();
	for (let i = 0; i < 500; i++) seen.add(_.random(5, 8));

	assert.deepEqual([...seen].sort(), [5, 6, 7]);
	assert.equal(_.random(1), 0);
	assert.equal(_.random(-1, 0), -1);
	assert.throws(() => _.random(5, 5), RangeError);
	assert.throws(() => _.random(8, 5), RangeError);
	assert.throws(() => _.random(0), RangeError);
});

test("toBase", () => {
	assert.equal(_.toBase(10, 2), "1010");
	assert.equal(_.toBase(255, 16), "ff");
	assert.throws(() => _.toBase(10, 1), RangeError);
	assert.throws(() => _.toBase(1.5, 2), RangeError);
	assert.throws(() => _.toBase("10", 2), TypeError);
});
