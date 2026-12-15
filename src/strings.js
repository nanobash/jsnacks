import { expectObject, expectString } from "./expect.js";
import { random } from "./math.js";

/**
 * Removes whitespace from both ends.
 *
 * @param {string} string
 * @returns {string}
 */
export function trim(string) {
	expectString("trim", string);
	return string.trim();
}

/**
 * Removes whitespace from the start.
 *
 * @param {string} string
 * @returns {string}
 */
export function ltrim(string) {
	expectString("ltrim", string);
	return string.trimStart();
}

/**
 * Removes whitespace from the end.
 *
 * @param {string} string
 * @returns {string}
 */
export function rtrim(string) {
	expectString("rtrim", string);
	return string.trimEnd();
}

/**
 * Makes the first character upper case and the rest lower case.
 *
 * @param {string} string
 * @returns {string}
 */
export function capitalize(string) {
	expectString("capitalize", string);
	const [first = "", ...rest] = string;

	return first.toUpperCase() + rest.join("").toLowerCase();
}

/**
 * Checks whether a string reads the same backwards. Case, spaces and
 * punctuation all count.
 *
 * @param {string} string
 * @returns {boolean}
 */
export function isPalindrome(string) {
	expectString("isPalindrome", string);
	return [...string].reverse().join("") === string;
}

/**
 * Picks a random character between two others, both included.
 *
 * @param {string} from A single character.
 * @param {string} to A single character, not before `from`.
 * @returns {string}
 */
export function randomChar(from, to) {
	expectString("randomChar", from);
	expectString("randomChar", to);

	if (from.length !== 1 || to.length !== 1 || from > to) {
		throw new RangeError("jsnacks.randomChar: expected two single characters in ascending order.");
	}

	return String.fromCharCode(random(from.charCodeAt(0), to.charCodeAt(0) + 1));
}

/** The characters escapeHtml() replaces by default, and what it replaces them with. */
export const htmlEntities = Object.freeze({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	'"': "&quot;",
	"'": "&#x27;",
	"(": "&#40;",
	")": "&#41;",
});

/**
 * Replaces characters that have a special meaning in HTML with entities.
 *
 * @param {string} string
 * @param {Object} [entities] Maps each character to its entity.
 * @returns {string}
 */
export function escapeHtml(string, entities = htmlEntities) {
	expectString("escapeHtml", string);
	expectObject("escapeHtml", entities);
	return replaceAll(string, new Map(Object.entries(entities)));
}

/**
 * Turns the entities written by escapeHtml() back into characters.
 *
 * @param {string} string
 * @param {Object} [entities] The map that was used to escape.
 * @returns {string}
 */
export function unescapeHtml(string, entities = htmlEntities) {
	expectString("unescapeHtml", string);
	expectObject("unescapeHtml", entities);
	return replaceAll(string, new Map(Object.entries(entities).map(([char, entity]) => [entity, char])));
}

// Replaces everything in one pass, so that replaced text is never replaced again.
function replaceAll(string, replacements) {
	if (replacements.size === 0) return string;
	const literals = [...replacements.keys()].map((text) => text.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"));

	return string.replace(new RegExp(literals.join("|"), "g"), (match) => replacements.get(match));
}

// The digits needed for one byte in each base.
const BYTE_DIGITS = { 2: 8, 8: 3, 16: 2 };

/**
 * Writes the code of each character in base 2, 8 or 16, separated by spaces.
 * Codes are padded to a full byte: toCharCodes("a", 2) is "01100001".
 *
 * @param {string} string
 * @param {2|8|16} base
 * @returns {string}
 */
export function toCharCodes(string, base) {
	expectString("toCharCodes", string);

	if (!Object.hasOwn(BYTE_DIGITS, base)) {
		throw new RangeError(`jsnacks.toCharCodes: expected base 2, 8 or 16, got ${base}.`);
	}

	return string
		.split("")
		.map((char) => char.charCodeAt(0).toString(base).padStart(BYTE_DIGITS[base], "0"))
		.join(" ");
}
