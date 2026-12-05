// Eight Million Integers, Least CPU Wins — main.ts
//
// Reads the single case file from /input/<id>.in and writes four lines
// (count, sum, min, max) to /output/<id>.out.
//
// Speed notes: the whole file is read once as a Buffer and parsed in a
// single byte-by-byte pass. No split, no regex, no trim, no per-integer
// allocation, no Math.min/Math.max spread. The sum stays a JS number:
// the bound is 8e15 < 2^53, so every addition is exact.

import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";

// The harness mounts exactly one case file in /input.
let inName = "";
for (const f of readdirSync(inputDir)) {
  if (f.endsWith(".in")) {
    inName = f;
    break;
  }
}
const outName = inName.slice(0, -3) + ".out";

const buf = readFileSync(inputDir + "/" + inName);
const n = buf.length;

let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;
let cur = 0; // magnitude of the integer being read
let neg = false; // its sign
let inNum = false; // inside an integer (digits seen, or a '-' seen)

for (let i = 0; i < n; i++) {
  const c = buf[i];
  if (c >= 48 && c <= 57) {
    // digit (the common case): accumulate magnitude
    cur = cur * 10 + (c - 48);
    inNum = true;
  } else if (c === 45) {
    // '-': start of a negative integer
    neg = true;
    inNum = true;
  } else if (inNum) {
    // any whitespace ends an integer
    const v = neg ? -cur : cur;
    count++;
    sum += v;
    if (v < min) min = v;
    if (v > max) max = v;
    cur = 0;
    neg = false;
    inNum = false;
  }
}
// The input may end without trailing whitespace: flush the last integer.
if (inNum) {
  const v = neg ? -cur : cur;
  count++;
  sum += v;
  if (v < min) min = v;
  if (v > max) max = v;
}

writeFileSync(
  outputDir + "/" + outName,
  count + "\n" + sum + "\n" + min + "\n" + max + "\n",
);
