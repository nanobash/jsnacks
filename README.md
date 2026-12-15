# jsnacks

[![CI](https://github.com/nanobash/jsnacks/actions/workflows/ci.yaml/badge.svg)](https://github.com/nanobash/jsnacks/actions/workflows/ci.yaml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**Bite-sized JavaScript functions** for arrays, objects, strings and numbers. No dependencies, about 3 KB minified and gzipped.

```js
import { shuffle, primes, isEqual } from "jsnacks";

shuffle(["a", "b", "c"]);                     // ["c", "a", "b"], or any other order
primes(20);                                   // [2, 3, 5, 7, 11, 13, 17, 19]
isEqual({ a: [1, 2] }, { a: [1, 2] });        // true
```

I first wrote this library in 2014, under the name Certain-Point. Version 2.0 is a rebuild: the same idea, with modules, tests and the old bugs fixed. The [changelog](CHANGELOG.md) lists what changed. It's a small, readable collection rather than a replacement for a library like Lodash.

## Getting started

**With npm**, install it from GitHub (it isn't on the npm registry). It needs Node 22.12 or later, or a bundler:

```bash
npm install github:nanobash/jsnacks
```

**In a web page**, download [`dist/jsnacks.min.js`](dist/jsnacks.min.js). It adds a single global, `jsnacks`:

```html
<script src="jsnacks.min.js"></script>
<script>
  jsnacks.capitalize("hello"); // "Hello"
</script>
```

## Functions

No function changes the array or object you give it. Wrong arguments throw a `TypeError` or a `RangeError` that says what's wrong:

```js
first("abc"); // TypeError: jsnacks.first: expected an array, got a string.
```

Every example in these tables runs as part of the tests.

### Arrays

| Example | Result | |
| --- | --- | --- |
| `sort([10, 9, 1])` | `[1, 9, 10]` | Numbers sort by value, anything else as text |
| `sort([10, 9, 1], "desc")` | `[10, 9, 1]` | |
| `first([1, 2, 3], 2)` | `[1, 2]` | One element if you leave out the count |
| `last([1, 2, 3], 2)` | `[2, 3]` | One element if you leave out the count |
| `slice([1, 2, 3, 4], 1, 3)` | `[2, 3]` | |
| `contains([1, 2], 2)` | `true` | Compares strictly: `"2"` is not `2` |
| `distinct([1, 1, 2])` | `[1, 2]` | One of each element |
| `duplicates([1, 1, 2])` | `[1]` | Elements that appear more than once |
| `singles([1, 1, 2])` | `[2]` | Elements that appear exactly once |
| `union([1, 2], [2, 3])` | `[1, 2, 3]` | Takes any number of arrays |
| `intersection([1, 2], [2, 3])` | `[2]` | |
| `difference([1, 2], [2, 3])` | `[1]` | |
| `range(0, 10, 4)` | `[0, 4, 8]` | The step is 1 by default and can be negative |

`shuffle(array)` returns a copy in random order, and `sample(array, n)` picks `n` random elements.

### Arrays and objects

Callbacks receive `(value, key, collection)`.

| Example | Result | |
| --- | --- | --- |
| `map({ a: 1, b: 2 }, (n, key) => key + n)` | `["a1", "b2"]` | Always returns an array |
| `filter({ a: 1, b: 2 }, (n) => n > 1)` | `[2]` | Always returns an array |
| `some([1, 2], (n) => n > 1)` | `true` | |
| `every([1, 2], (n) => n > 1)` | `false` | |
| `isEmpty({})` | `true` | Also takes strings |
| `keys({ a: 1, b: 2 })` | `["a", "b"]` | |
| `values({ a: 1, b: 2 })` | `[1, 2]` | |
| `get({ a: 1 }, "a")` | `1` | Ignores inherited keys such as `toString` |
| `invert({ a: "x", b: "y" })` | `{ x: "a", y: "b" }` | |
| `merge({ a: 1, b: 1 }, { b: 2 })` | `{ a: 1, b: 2 }` | |
| `isEqual({ a: { b: 1 } }, { a: { b: 1 } })` | `true` | Compares deeply |
| `clone({ a: [1, 2] })` | `{ a: [1, 2] }` | Copies deeply |

`each(collection, fn)` calls `fn` for every element. `eachWithNeighbors(collection, fn)` also passes the elements on either side: `(previous, value, next, key, collection)`.

### Strings

| Example | Result | |
| --- | --- | --- |
| `trim("  a  ")` | `"a"` | |
| `ltrim("  a  ")` | `"a  "` | |
| `rtrim("  a  ")` | `"  a"` | |
| `capitalize("hELLO")` | `"Hello"` | |
| `isPalindrome("racecar")` | `true` | Case, spaces and punctuation count |
| `escapeHtml("<b>")` | `"&lt;b&gt;"` | |
| `unescapeHtml("&lt;b&gt;")` | `"<b>"` | |
| `toCharCodes("ab", 2)` | `"01100001 01100010"` | Base 2, 8 or 16 |

`randomChar("a", "z")` picks a random character between two others. `escapeHtml` and `unescapeHtml` take your own entity map as an optional second argument; `htmlEntities` is the default one.

### Numbers

| Example | Result | |
| --- | --- | --- |
| `min([3, 1, 2])` | `1` | |
| `max([3, 1, 2])` | `3` | |
| `isInteger("5")` | `false` | |
| `isPrime(97)` | `true` | |
| `primes(10)` | `[2, 3, 5, 7]` | Up to and including the limit |
| `factorial(5)` | `120` | Up to 18, after which results aren't exact |
| `isFactorial(120)` | `true` | |
| `fibonacci(7)` | `[0, 1, 1, 2, 3, 5, 8]` | Up to 79 numbers, for the same reason |
| `isFibonacci(8)` | `true` | |
| `toBase(255, 16)` | `"ff"` | |

`random(5, 8)` returns 5, 6 or 7, and `random(3)` returns 0, 1 or 2. The random functions use `Math.random()`, so don't use them for passwords or tokens.

### Types

| Example | Result | |
| --- | --- | --- |
| `type(/a/)` | `"regexp"` | |
| `type(null)` | `"null"` | |
| `isObject([])` | `false` | |

There is one check per type: `isNumber`, `isString`, `isBoolean`, `isNull`, `isUndefined`, `isArray`, `isObject`, `isRegExp`, `isDate`, `isFunction` and `isArguments`.

### Functions and timing

`bind(context, fn)` fixes a function's `this`, and `times(n, fn)` calls `fn` with each index from 0 to `n - 1`. `stopwatch()` measures time between laps:

```js
const watch = stopwatch();
loadData();
watch.lap();  // milliseconds since the start
render();
watch.lap();  // milliseconds since the previous lap
watch.laps(); // both, as an array
```

## Development

```bash
npm install
npm test
npm run build
```

The source is in [`src/`](src), with one test file per module in [`test/`](test). Run the build after changing the source and commit the result: CI fails if `dist/` is out of date.

## License

[MIT](LICENSE)
