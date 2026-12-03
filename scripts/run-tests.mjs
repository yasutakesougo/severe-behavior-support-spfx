#!/usr/bin/env node
/**
 * Cross-platform test runner for Node.js + tsx test suites.
 * Enumerates `*.test.ts` recursively without relying on shell glob expansion
 * and fails closed if zero test files are discovered.
 */
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const require = createRequire(import.meta.url);
const root = process.cwd();
const testsRoot = path.resolve(root, process.env.SBS_TEST_ROOT ?? "tests");

/** Recursively collect `*.test.ts` paths relative to cwd using POSIX separators. */
function collectTestFiles(dirPath) {
  if (!existsSync(dirPath)) {
    return [];
  }
  const collected = [];
  for (const entry of readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      collected.push(...collectTestFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".test.ts")) {
      collected.push(path.relative(root, fullPath).split(path.sep).join("/"));
    }
  }
  return collected.sort();
}

const testFiles = collectTestFiles(testsRoot);
if (testFiles.length === 0) {
  console.error(`No *.test.ts files found under ${testsRoot}`);
  process.exit(1);
}

const tsxCli = require.resolve("tsx/cli");
const extraArgs = process.argv.slice(2);
const result = spawnSync(process.execPath, [tsxCli, "--test", ...extraArgs, ...testFiles], {
  cwd: root,
  stdio: "inherit",
});

if (result.error) {
  console.error(result.error);
  process.exit(1);
}
if (result.signal) {
  console.error(`Test runner terminated by signal ${result.signal}`);
  process.exit(1);
}
process.exit(result.status ?? 1);
