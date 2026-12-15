import { expectFunction, expectInteger } from "./expect.js";

/**
 * Returns a function that always runs with the given `this`.
 *
 * @param {*} context
 * @param {Function} fn
 * @returns {Function}
 */
export function bind(context, fn) {
	expectFunction("bind", fn);
	return (...args) => fn.apply(context, args);
}

/**
 * Calls fn(index) n times.
 *
 * @param {number} n
 * @param {Function} fn
 */
export function times(n, fn) {
	expectInteger("times", n, 0);
	expectFunction("times", fn);

	for (let i = 0; i < n; i++) fn(i);
}

/**
 * Starts a stopwatch. `lap()` records and returns the milliseconds since the
 * previous lap, or since the start. `laps()` lists every lap so far.
 *
 * @returns {{ lap: function(): number, laps: function(): number[] }}
 */
export function stopwatch() {
	const recorded = [];
	let previous = performance.now();

	return {
		lap() {
			const now = performance.now();
			recorded.push(now - previous);
			previous = now;

			return recorded.at(-1);
		},
		laps: () => [...recorded],
	};
}
