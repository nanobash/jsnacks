import { expectCollection, expectFunction, expectObject } from "./expect.js";
import { isArray, isDate, isObject, isRegExp, isString } from "./types.js";

/**
 * Lists a collection as [key, value] pairs. Array keys are numbers.
 *
 * @param {Array|Object} collection
 * @returns {Array}
 */
function entries(collection) {
	return isArray(collection) ? [...collection.entries()] : Object.entries(collection);
}

function checkedEntries(caller, collection, fn) {
	expectCollection(caller, collection);
	expectFunction(caller, fn);

	return entries(collection);
}

/**
 * Checks whether an array, object or string has nothing in it.
 *
 * @param {Array|Object|string} value
 * @returns {boolean}
 */
export function isEmpty(value) {
	if (isString(value) || isArray(value)) return value.length === 0;

	expectCollection("isEmpty", value);
	return Object.keys(value).length === 0;
}

/**
 * Calls fn(value, key, collection) for every element.
 *
 * @param {Array|Object} collection
 * @param {Function} fn
 */
export function each(collection, fn) {
	for (const [key, value] of checkedEntries("each", collection, fn)) {
		fn(value, key, collection);
	}
}

/**
 * Calls fn(previous, value, next, key, collection) for every element.
 * `previous` is undefined for the first element, and `next` for the last.
 *
 * @param {Array|Object} collection
 * @param {Function} fn
 */
export function eachWithNeighbors(collection, fn) {
	const list = checkedEntries("eachWithNeighbors", collection, fn);

	list.forEach(([key, value], i) => {
		fn(list[i - 1]?.[1], value, list[i + 1]?.[1], key, collection);
	});
}

/**
 * Collects the results of fn(value, key, collection) in a new array.
 *
 * @param {Array|Object} collection
 * @param {Function} fn
 * @returns {Array}
 */
export function map(collection, fn) {
	return checkedEntries("map", collection, fn).map(([key, value]) => fn(value, key, collection));
}

/**
 * Collects the values for which fn(value, key, collection) is truthy in a new array.
 *
 * @param {Array|Object} collection
 * @param {Function} fn
 * @returns {Array}
 */
export function filter(collection, fn) {
	return checkedEntries("filter", collection, fn)
		.filter(([key, value]) => fn(value, key, collection))
		.map(([, value]) => value);
}

/**
 * Checks whether fn(value, key, collection) is truthy for at least one element.
 *
 * @param {Array|Object} collection
 * @param {Function} fn
 * @returns {boolean}
 */
export function some(collection, fn) {
	return checkedEntries("some", collection, fn).some(([key, value]) => fn(value, key, collection));
}

/**
 * Checks whether fn(value, key, collection) is truthy for every element.
 *
 * @param {Array|Object} collection
 * @param {Function} fn
 * @returns {boolean}
 */
export function every(collection, fn) {
	return checkedEntries("every", collection, fn).every(([key, value]) => fn(value, key, collection));
}

/**
 * @param {Object} object
 * @returns {string[]}
 */
export function keys(object) {
	expectObject("keys", object);
	return Object.keys(object);
}

/**
 * @param {Object} object
 * @returns {Array}
 */
export function values(object) {
	expectObject("values", object);
	return Object.values(object);
}

/**
 * Reads an object's own property, ignoring inherited ones such as "toString".
 *
 * @param {Object} object
 * @param {string} key
 * @returns {*} The value, or undefined if the object has no such key.
 */
export function get(object, key) {
	expectObject("get", object);
	return Object.hasOwn(object, key) ? object[key] : undefined;
}

/**
 * Swaps keys and values. If a value repeats, its last key wins.
 *
 * @param {Object} object
 * @returns {Object}
 */
export function invert(object) {
	expectObject("invert", object);
	return Object.fromEntries(Object.entries(object).map(([key, value]) => [value, key]));
}

/**
 * Combines two objects into a new one. The second wins where keys clash.
 *
 * @param {Object} a
 * @param {Object} b
 * @returns {Object}
 */
export function merge(a, b) {
	expectObject("merge", a);
	expectObject("merge", b);
	return { ...a, ...b };
}

/**
 * Compares two values deeply. Looks inside arrays, objects, dates and regular
 * expressions; anything else, such as a Map or a function, equals only itself.
 *
 * @param {*} a
 * @param {*} b
 * @returns {boolean}
 */
export function isEqual(a, b) {
	return equal(a, b, new Map());
}

// `pending` maps each object on the current path to the one it is being
// compared with, so that circular references end instead of recursing forever.
function equal(a, b, pending) {
	if (a === b || (Number.isNaN(a) && Number.isNaN(b))) return true;
	if (isDate(a) && isDate(b)) return equal(a.getTime(), b.getTime(), pending);
	if (isRegExp(a) && isRegExp(b)) return String(a) === String(b);

	const comparable = (isArray(a) && isArray(b)) || (isObject(a) && isObject(b));
	if (!comparable || Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
	if (pending.has(a)) return pending.get(a) === b;

	const aKeys = Object.keys(a);
	if (a.length !== b.length || aKeys.length !== Object.keys(b).length) return false;

	pending.set(a, b);
	const result = aKeys.every((key) => Object.hasOwn(b, key) && equal(a[key], b[key], pending));
	pending.delete(a);

	return result;
}

/**
 * Copies a value deeply. Arrays, objects, dates and regular expressions are
 * copied; anything else, such as a Map or a function, is shared with the original.
 *
 * @param {*} value
 * @returns {*}
 */
export function clone(value) {
	return copy(value, new Map());
}

function copy(value, done) {
	if (isDate(value)) return new Date(value);
	if (isRegExp(value)) return new RegExp(value);
	if (!isArray(value) && !isObject(value)) return value;
	if (done.has(value)) return done.get(value);

	const result = isArray(value) ? new Array(value.length) : Object.create(Object.getPrototypeOf(value));
	done.set(value, result);

	for (const key of Object.keys(value)) {
		// Plain assignment to a "__proto__" key would replace the prototype.
		Object.defineProperty(result, key, {
			value: copy(value[key], done),
			configurable: true,
			enumerable: true,
			writable: true,
		});
	}

	return result;
}
