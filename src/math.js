import { expectArray, expectInteger, expectNumber } from "./expect.js";

// The largest inputs whose results a JavaScript number still holds exactly.
const MAX_FACTORIAL = 18;
const MAX_FIBONACCI_COUNT = 79;

/**
 * Checks whether a value is an integer number. Numeric strings are not.
 *
 * @param {*} value
 * @returns {boolean}
 */
export const isInteger = (value) => Number.isInteger(value);

/**
 * Finds the smallest element.
 *
 * @param {Array} array
 * @returns {*} The element, or undefined if the array is empty.
 */
export function min(array) {
	expectArray("min", array);
	return array.length ? array.reduce((a, b) => (b < a ? b : a)) : undefined;
}

/**
 * Finds the largest element.
 *
 * @param {Array} array
 * @returns {*} The element, or undefined if the array is empty.
 */
export function max(array) {
	expectArray("max", array);
	return array.length ? array.reduce((a, b) => (b > a ? b : a)) : undefined;
}

/**
 * Checks whether a number is prime.
 *
 * @param {number} n
 * @returns {boolean}
 */
export function isPrime(n) {
	expectNumber("isPrime", n);
	if (!Number.isInteger(n) || n < 2) return false;

	// A composite number always has a factor no larger than its square root.
	for (let i = 2; i * i <= n; i++) {
		if (n % i === 0) return false;
	}

	return true;
}

/**
 * Lists the primes up to and including a limit, using the sieve of Eratosthenes.
 *
 * @param {number} limit
 * @returns {number[]}
 */
export function primes(limit) {
	expectInteger("primes", limit, 0);

	const composite = new Uint8Array(limit + 1);
	const found = [];

	for (let i = 2; i <= limit; i++) {
		if (composite[i]) continue;

		found.push(i);
		for (let j = i * i; j <= limit; j += i) composite[j] = 1;
	}

	return found;
}

/**
 * Multiplies the integers from 1 to n.
 *
 * @param {number} n From 0 to 18. Larger results would not be exact.
 * @returns {number}
 */
export function factorial(n) {
	expectInteger("factorial", n, 0, MAX_FACTORIAL);

	let result = 1;
	for (let i = 2; i <= n; i++) result *= i;

	return result;
}

/**
 * Checks whether a number is the factorial of some integer, as 120 is of 5.
 *
 * @param {number} n
 * @returns {boolean}
 */
export function isFactorial(n) {
	expectNumber("isFactorial", n);

	let product = 1;
	for (let i = 2; product < n && i <= MAX_FACTORIAL; i++) product *= i;

	return product === n;
}

/**
 * Lists the first numbers of the Fibonacci sequence, starting from 0.
 *
 * @param {number} count From 0 to 79. Later numbers would not be exact.
 * @returns {number[]}
 */
export function fibonacci(count) {
	expectInteger("fibonacci", count, 0, MAX_FIBONACCI_COUNT);

	const sequence = [];
	for (let i = 0; i < count; i++) {
		sequence.push(i < 2 ? i : sequence[i - 1] + sequence[i - 2]);
	}

	return sequence;
}

/**
 * Checks whether a number is in the Fibonacci sequence.
 *
 * @param {number} n
 * @returns {boolean}
 */
export function isFibonacci(n) {
	expectNumber("isFibonacci", n);
	return fibonacci(MAX_FIBONACCI_COUNT).includes(n);
}

/**
 * Picks a random integer. random(max) starts from 0; random(min, max) from
 * `min`. Neither returns `max` itself. Not suitable for passwords or tokens.
 *
 * @param {number} min
 * @param {number} [max]
 * @returns {number}
 */
export function random(min, max) {
	if (max === undefined) [min, max] = [0, min];

	expectInteger("random", min);
	expectInteger("random", max);

	if (min >= max) {
		throw new RangeError(`jsnacks.random: expected a maximum above ${min}, got ${max}.`);
	}

	return min + Math.floor(Math.random() * (max - min));
}

/**
 * Writes an integer in another base: toBase(255, 16) is "ff".
 *
 * @param {number} n
 * @param {number} base From 2 to 36.
 * @returns {string}
 */
export function toBase(n, base) {
	expectInteger("toBase", n);
	expectInteger("toBase", base, 2, 36);
	return n.toString(base);
}
