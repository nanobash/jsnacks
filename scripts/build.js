// Bundles src/ into one minified file for use with a plain <script> tag.
import { readFileSync } from "node:fs";
import { build } from "esbuild";

const root = new URL("..", import.meta.url);
const { version, license } = JSON.parse(readFileSync(new URL("package.json", root), "utf8"));

await build({
	absWorkingDir: import.meta.dirname + "/..",
	entryPoints: ["src/index.js"],
	outfile: "dist/jsnacks.min.js",
	bundle: true,
	minify: true,
	format: "iife",
	globalName: "jsnacks",
	target: "es2022",
	banner: { js: `/*! jsnacks ${version} | ${license} License | https://github.com/nanobash/jsnacks */` },
});
