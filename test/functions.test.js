import test from "node:test";
import assert from "node:assert/strict";
import * as _ from "../src/index.js";

test("bind fixes the context and passes arguments on", () => {
	const add = _.bind({ base: 10 }, function (a, b) {
		return this.base + a + b;
	});

	assert.equal(add(1, 2), 13);
	assert.throws(() => _.bind({}, "nope"), TypeError);
});

test("times calls the function with each index", () => {
	const seen = [];
	_.times(3, (i) => seen.push(i));

	assert.deepEqual(seen, [0, 1, 2]);
	assert.throws(() => _.times(-1, () => {}), RangeError);
	assert.throws(() => _.times(1), TypeError);
});

test("stopwatch records the time between laps", (t) => {
	let now = 100;
	t.mock.method(performance, "now", () => now);

	const watch = _.stopwatch();
	now = 130;
	assert.equal(watch.lap(), 30);
	now = 135;
	assert.equal(watch.lap(), 5);
	assert.deepEqual(watch.laps(), [30, 5]);

	watch.laps().push(99);
	assert.deepEqual(watch.laps(), [30, 5], "the returned list is a copy");
});
