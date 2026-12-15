/**
 * Names the built-in type of a value in lower case, for example "array", "null" or "regexp".
 *
 * @param {*} value
 * @returns {string}
 */
export function type(value) {
	return Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
}

/** @param {*} value @returns {boolean} True for any number, including NaN. */
export const isNumber = (value) => type(value) === "number";

/** @param {*} value @returns {boolean} */
export const isString = (value) => type(value) === "string";

/** @param {*} value @returns {boolean} */
export const isBoolean = (value) => type(value) === "boolean";

/** @param {*} value @returns {boolean} */
export const isNull = (value) => value === null;

/** @param {*} value @returns {boolean} */
export const isUndefined = (value) => value === undefined;

/** @param {*} value @returns {boolean} */
export const isArray = (value) => Array.isArray(value);

/** @param {*} value @returns {boolean} True for objects, but not for arrays, functions, dates and so on. */
export const isObject = (value) => type(value) === "object";

/** @param {*} value @returns {boolean} */
export const isRegExp = (value) => type(value) === "regexp";

/** @param {*} value @returns {boolean} */
export const isDate = (value) => type(value) === "date";

/** @param {*} value @returns {boolean} True for any function, including async functions and classes. */
export const isFunction = (value) => typeof value === "function";

/** @param {*} value @returns {boolean} True for a function's `arguments` object. */
export const isArguments = (value) => type(value) === "arguments";
