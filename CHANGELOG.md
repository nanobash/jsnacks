# Changelog

All notable changes to jsnacks are listed here. Versions follow [Semantic Versioning](https://semver.org).

## [2.0.0] - 2026-12-16

A rebuild of the 2014 library, which was called Certain-Point. Almost all code written for 1.0 needs changes: see **Renamed** and **Removed**.

### Changed (breaking)

- The library is now a set of ES modules, with named exports instead of the `CP` global. `dist/jsnacks.min.js` provides a `jsnacks` global for plain `<script>` tags.
- It works in Node as well as browsers. Loading 1.0 in Node crashed.
- Wrong arguments throw a `TypeError` or `RangeError` instead of showing an `alert()` and returning `undefined`.
- `isInteger` no longer accepts strings or `null`, and `contains` no longer converts types.
- Callbacks receive array indexes as numbers instead of strings, and are no longer called with the library as `this`.
- `clone` also copies nested arrays, dates and regular expressions, which used to be shared with the original.
- `sort` takes `"asc"` or `"desc"` instead of `true` or `false`.

### Renamed

| 1.0 | 2.0 |
| --- | --- |
| `eachSide` | `eachWithNeighbors`, with the arguments `(previous, value, next, key, collection)` |
| `indexBy` | `get` |
| `mergeLists` | `merge` |
| `palindrome` | `isPalindrome` |
| `escape`, `unescape` | `escapeHtml`, `unescapeHtml` |
| `eliminate(a, b)` | `difference(a, b)` |
| `eliminate(a, b, false)` | `intersection(a, b)` |
| `repeat` | `duplicates` |
| `unique` | `singles` |
| `rest` | `slice` |
| `randElem` | `sample` |
| `minMax(array)`, `minMax(array, false)` | `min(array)`, `max(array)` |
| `isPrime(n, true)` | `primes(n)` |
| `isFactorial(n)` | `factorial(n)` |
| `isFactorial(n, true)` | `isFactorial(n)`, which returns `true` or `false` |
| `isFibonacci(n, true)` | `fibonacci(n + 1)`: the argument is now the length of the list |
| `convert(string, base)` | `toBase` for integers, `toCharCodes` for text |
| `iters` | `times`, without the context argument |
| `elapsed` | `stopwatch` |

### Removed

- `encrypt` and `decrypt`, which only squared character codes and protected nothing.
- `evaluate`, which ran a string as code.
- `addEntities` and `removeEntities`, which changed the behaviour of every later call. Pass an entity map to `escapeHtml` instead.
- `functions`, `noConflict` and `version`, which ES modules make unnecessary.
- `assert`, which only returned a string.

### Added

- `isEmpty` accepts objects and strings as well as arrays, and `some` and `every` accept objects.
- `isEqual` compares nested values, dates and regular expressions, and both it and `clone` handle circular references.
- `range` can count down with a negative step.

### Fixed

- `randomChar` always crashed outside old versions of Firefox.
- `shuffle` and `randElem` never finished if the array had too many duplicates, and `random` never finished if both limits were equal.
- `isEqual` ignored extra keys in the second object, treated `1` and `"1"` as equal, and called identical objects different if they had repeated values.
- `last` and `sort` changed the array they were given.
- `isPrime` accepted negative numbers and fractions.
- `isPrime(1, true)` listed 2 as a prime up to 1.
- `isFactorial(2, true)` and `isFibonacci(2)` returned `false`.
- `contains(["1"], "1")` returned `false`.
- `capitalize` crashed on an empty string.
- `range` ignored a missing step and returned one element.
- The minified file's `unescape` did not match the main file's, and left entities in place. The minified file is now generated, and CI checks it.

### Project

- Tests that run in CI on Node 22, 24 and 26, including every example in the README.
- A README, this changelog and a `LICENSE` file.

## [1.0.0] - 2014-04-17

The original release, as Certain-Point.

[2.0.0]: https://github.com/nanobash/jsnacks/compare/31d7b50...master
[1.0.0]: https://github.com/nanobash/jsnacks/tree/31d7b50
