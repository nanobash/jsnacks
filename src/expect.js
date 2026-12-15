// Argument checks shared by the other modules. Not part of the public API.
import { isArray, isFunction, isNumber, isObject, isString, type } from "./types.js";

function typeError(caller, expected, value) {
	const actual = type(value);
	const article = /^[aeiou]/.test(actual) ? "an" : "a";
	const got = value === null || value === undefined ? actual : `${article} ${actual}`;

	return new TypeError(`jsnacks.${caller}: expected ${expected}, got ${got}.`);
}

export function expectArray(caller, value) {
	if (!isArray(value)) throw typeError(caller, "an array", value);
}

export function expectObject(caller, value) {
	if (!isObject(value)) throw typeError(caller, "an object", value);
}

export function expectCollection(caller, value) {
	if (!isArray(value) && !isObject(value)) throw typeError(caller, "an array or an object", value);
}

export function expectString(caller, value) {
	if (!isString(value)) throw typeError(caller, "a string", value);
}

export function expectFunction(caller, value) {
	if (!isFunction(value)) throw typeError(caller, "a function", value);
}

export function expectNumber(caller, value) {
	if (!isNumber(value)) throw typeError(caller, "a number", value);
}

export function expectInteger(caller, value, min = -Infinity, max = Infinity) {
	expectNumber(caller, value);

	if (!Number.isSafeInteger(value) || value < min || value > max) {
		let limits = "";
		if (min !== -Infinity) limits = max === Infinity ? ` of ${min} or more` : ` from ${min} to ${max}`;

		throw new RangeError(`jsnacks.${caller}: expected an integer${limits}, got ${value}.`);
	}
}
