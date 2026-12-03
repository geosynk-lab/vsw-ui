#!/usr/bin/env node
/**
 * vsw-ui-check: runs only the @geosynk/vsw-ui/eslint rules over an app and exits 1 on any error.
 *
 *   npx vsw-ui-check            # lints ./src
 *   npx vsw-ui-check src --strict   # warnings (JSX hints) fail too
 *
 * Why a separate command: the VertiGIS SDK's ESLint config loads eslint-plugin-only-warn, which turns every
 * error into a warning, so `eslint` never fails on the vsw-ui gate. This runs the preset on its own, so it does.
 * Test files (*.test.*, *.spec.*) are skipped. `// eslint-disable-next-line vsw-ui/<rule> -- reason` still works.
 */
import { readFileSync, readdirSync, realpathSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

import { ESLint } from "eslint";

import vswUi from "./index.js";

const SKIP_DIRS = new Set(["node_modules", "build", "dist", ".git"]);
const isSource = name => /\.(ts|tsx|js|jsx)$/.test(name) && !/\.(test|spec|d)\.[jt]sx?$/.test(name);
const walk = dir =>
    readdirSync(dir).flatMap(name => {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) return SKIP_DIRS.has(name) ? [] : walk(path);
        return isSource(name) ? [path] : [];
    });

/** Lints every source file under `dir` with `config` (default: the preset). Returns the messages of the gate's rules. */
export async function check(dir, config = vswUi) {
    const { default: parser } = await import("@typescript-eslint/parser");
    const eslint = new ESLint({
        overrideConfigFile: true,
        overrideConfig: [{ languageOptions: { parser, parserOptions: { ecmaFeatures: { jsx: true } } }, linterOptions: { reportUnusedDisableDirectives: "off" } }, ...config],
    });
    const found = [];
    for (const file of walk(dir)) {
        // lintText with a relative name, so files outside the working directory can be checked too.
        const [result] = await eslint.lintText(readFileSync(file, "utf8"), { filePath: join("src", relative(dir, file)) });
        for (const m of result.messages) {
            if (m.ruleId === "no-restricted-imports" || m.ruleId?.startsWith("vsw-ui/")) found.push({ file, ...m });
        }
    }
    return found;
}

/** Prints the messages and returns the exit code. */
export function report(found, strict = false) {
    for (const m of found) console.log(`${m.file}:${m.line}:${m.column}  ${m.severity === 2 ? "error" : "warn "}  ${m.message}  ${m.ruleId}`);
    const errors = found.filter(m => m.severity === 2).length;
    const warnings = found.length - errors;
    console.log(`${errors || (strict && warnings) ? "FAIL" : "PASS"}  vsw-ui-check: ${errors} error(s), ${warnings} warning(s)`);
    return errors || (strict && warnings) ? 1 : 0;
}

// Run as a command? Compare real paths: package managers reach this file through a symlink (pnpm) or a bin shim.
const isMain = (() => {
    try {
        return Boolean(process.argv[1]) && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
    } catch {
        return false;
    }
})();

if (isMain) {
    const args = process.argv.slice(2);
    const dir = args.find(a => !a.startsWith("--")) ?? "src";
    process.exit(report(await check(dir), args.includes("--strict")));
}
