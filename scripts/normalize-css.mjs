#!/usr/bin/env node
/**
 * Renames fractional spacing custom properties.
 *
 * FlexUI 2.0.1 emits theme scale keys verbatim, so the fractional spacing keys
 * become `--flexui-space-0.5` and similar. A dot is not valid in a CSS
 * identifier, so strict parsers (Lightning CSS, used by Next.js) reject the
 * file. The site build rewrites the dot to an underscore, which keeps every
 * token in the stylesheet and makes the output valid CSS. No generated rule
 * references these properties; spacing utilities inline their values.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "styles", "flexui.css");

const css = fs.readFileSync(file, "utf8");
const pattern = /--flexui-space-(\d+)\.(\d+)/g;
const matches = [...css.matchAll(pattern)];

if (matches.length > 0) {
  fs.writeFileSync(file, css.replace(pattern, "--flexui-space-$1_$2"));
  console.log(`normalized ${path.relative(root, file)}: renamed ${matches.length} fractional token names`);
} else {
  console.log(`normalized ${path.relative(root, file)}: nothing to rename`);
}
