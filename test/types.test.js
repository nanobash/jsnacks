import test from "node:test";
import assert from "node:assert/strict";
import * as _ from "../src/index.js";

test("type names the built-in type of any value", () => {
	const cases = [
		[1, "number"],
		["a", "string"],
		[true, "boolean"],
		[null, "null"],
		[undefined, "undefined"],
		[[], "array"],
		[{}, "object"],
		[/a/, "regexp"],
		[new Date(), "date"],
		[() => {}, "function"],
		[new Map(), "map"],
	];

	for (const [value, expected] of cases) {
		assert.equal(_.type(value), expected);
	}
});

test("each is* check accepts its own type and rejects the others", () => {
	const samples = {
		isNumber: 1,
		isString: "a",
		isBoolean: false,
		isNull: null,
		isUndefined: undefined,
		isArray: [],
		isObject: {},
		isRegExp: /a/,
		isDate: new Date(),
		isFunction: () => {},
		isArguments: (function () { return arguments; })(),
	};

	for (const check of Object.keys(samples)) {
		for (const [owner, value] of Object.entries(samples)) {
			assert.equal(_[check](value), check === owner, `${check} given the ${owner} sample`);
		}
	}
});

test("isFunction accepts async functions, generators and classes", () => {
	assert.ok(_.isFunction(async () => {}));
	assert.ok(_.isFunction(function* () {}));
	assert.ok(_.isFunction(class {}));
});
