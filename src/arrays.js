import { expectArray, expectInteger, expectNumber } from "./expect.js";
import { random } from "./math.js";
import { isNumber } from "./types.js";

/**
 * Sorts a copy of an array. An array of numbers is sorted by value, anything
 * else as text.
 *
 * @param {Array} array
 * @param {"asc"|"desc"} [order]
 * @returns {Array}
 */
export function sort(array, order = "asc") {
	expectArray("sort", array);

	if (order !== "asc" && order !== "desc") {
		throw new RangeError(`jsnacks.sort: expected "asc" or "desc", got ${String(order)}.`);
	}

	const sorted = [...array].sort(array.every(isNumber) ? (a, b) => a - b : undefined);
	return order === "asc" ? sorted : sorted.reverse();
}

/**
 * Lists the elements of the first array that are not in the second.
 *
 * @param {Array} a
 * @param {Array} b
 * @returns {Array}
 */
export function difference(a, b) {
	expectArray("difference", a);
	expectArray("difference", b);
	const other = new Set(b);

	return a.filter((value) => !other.has(value));
}

/**
 * Lists the elements of the first array that are also in the second.
 *
 * @param {Array} a
 * @param {Array} b
 * @returns {Array}
 */
export function intersection(a, b) {
	expectArray("intersection", a);
	expectArray("intersection", b);
	const other = new Set(b);

	return a.filter((value) => other.has(value));
}

/**
 * Combines any number of arrays, keeping one of each element.
 *
 * @param {...Array} arrays
 * @returns {Array}
 */
export function union(...arrays) {
	arrays.forEach((array) => expectArray("union", array));
	return [...new Set(arrays.flat())];
}

/**
 * Keeps one of each element: [1, 1, 2] gives [1, 2].
 *
 * @param {Array} array
 * @returns {Array}
 */
export function distinct(array) {
	expectArray("distinct", array);
	return [...new Set(array)];
}

/**
 * Lists, once each, the elements that appear more than once: [1, 1, 2] gives [1].
 *
 * @param {Array} array
 * @returns {Array}
 */
export function duplicates(array) {
	expectArray("duplicates", array);
	return [...countElements(array)].filter(([, count]) => count > 1).map(([value]) => value);
}

/**
 * Lists the elements that appear exactly once: [1, 1, 2] gives [2].
 *
 * @param {Array} array
 * @returns {Array}
 */
export function singles(array) {
	expectArray("singles", array);
	return [...countElements(array)].filter(([, count]) => count === 1).map(([value]) => value);
}

function countElements(array) {
	const counts = new Map();
	for (const value of array) counts.set(value, (counts.get(value) ?? 0) + 1);

	return counts;
}

/**
 * Checks whether an array has an element, without converting types.
 *
 * @param {Array} array
 * @param {*} value
 * @returns {boolean}
 */
export function contains(array, value) {
	expectArray("contains", array);
	return array.includes(value);
}

/**
 * Copies the first n elements.
 *
 * @param {Array} array
 * @param {number} [n]
 * @returns {Array}
 */
export function first(array, n = 1) {
	expectArray("first", array);
	expectInteger("first", n, 0);
	return array.slice(0, n);
}

/**
 * Copies the last n elements, in their original order.
 *
 * @param {Array} array
 * @param {number} [n]
 * @returns {Array}
 */
export function last(array, n = 1) {
	expectArray("last", array);
	expectInteger("last", n, 0);
	return array.slice(Math.max(array.length - n, 0));
}

/**
 * Copies the elements from index `start` up to, but not including, `end`.
 *
 * @param {Array} array
 * @param {number} start
 * @param {number} [end]
 * @returns {Array}
 */
export function slice(array, start, end = array?.length) {
	expectArray("slice", array);
	expectInteger("slice", start);
	expectInteger("slice", end);
	return array.slice(start, end);
}

/**
 * Picks n random elements, each position at most once.
 *
 * @param {Array} array
 * @param {number} [n]
 * @returns {Array}
 */
export function sample(array, n = 1) {
	expectArray("sample", array);
	expectInteger("sample", n, 0);

	const pool = [...array];
	const size = Math.min(n, pool.length);

	// A Fisher-Yates shuffle that stops once enough elements are in place.
	for (let i = 0; i < size; i++) {
		const j = random(i, pool.length);
		[pool[i], pool[j]] = [pool[j], pool[i]];
	}

	return pool.slice(0, size);
}

/**
 * Copies an array in random order.
 *
 * @param {Array} array
 * @returns {Array}
 */
export function shuffle(array) {
	expectArray("shuffle", array);
	return sample(array, array.length);
}

/**
 * Lists numbers from `start` up to, but not including, `stop`. A negative step
 * counts down.
 *
 * @param {number} start
 * @param {number} stop
 * @param {number} [step]
 * @returns {number[]}
 */
export function range(start, stop, step = 1) {
	for (const value of [start, stop, step]) expectNumber("range", value);

	if (![start, stop, step].every(Number.isFinite) || step === 0) {
		throw new RangeError("jsnacks.range: expected finite numbers and a step other than 0.");
	}

	const length = Math.max(Math.ceil((stop - start) / step), 0);
	return Array.from({ length }, (_, i) => start + i * step);
}
