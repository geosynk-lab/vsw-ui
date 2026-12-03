#!/usr/bin/env node
/**
 * The vsw-ui lint gate for this repo, with real exit codes (the SDK's ESLint config turns errors into warnings).
 * - The showcase is an app: the whole preset.
 * - The library: its own JSX rules (no hover-only title= tooltips, no icon-only Button).
 */
import { check, report } from "../eslint/check.mjs";
import { vswUiPlugin } from "../eslint/index.js";

const libRules = [{ files: ["**/*.tsx"], plugins: { "vsw-ui": vswUiPlugin }, rules: { "vsw-ui/no-native-title": "error", "vsw-ui/no-icon-only-button": "error" } }];
const code = report(await check("src/showcase"), true) | report(await check("src/lib", libRules), true);
process.exit(code);
