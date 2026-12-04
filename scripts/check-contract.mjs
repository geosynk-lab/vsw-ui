#!/usr/bin/env node
/**
 * Keeps contract/components.json in step with the package's real exports.
 *
 * Every public component (a PascalCase value export of an entry point) must be listed in the contract under that
 * entry, or in `internal` with a reason, and every listed name must be exported. Exit 1 on any mismatch.
 *
 *   node scripts/check-contract.mjs          check
 *   node scripts/check-contract.mjs --list   print the exports per entry point
 */
import { readFileSync } from "node:fs";
import ts from "typescript";

const ENTRY_FILES = {
    "@geosynk/vsw-ui": "src/lib/index.ts",
    "@geosynk/vsw-ui/data-grid": "src/lib/data-grid/index.ts",
    "@geosynk/vsw-ui/advanced-table": "src/lib/advanced-table/index.ts",
    "@geosynk/vsw-ui/charts": "src/lib/charts/index.ts",
    "@geosynk/vsw-ui/color": "src/lib/color/index.ts",
    "@geosynk/vsw-ui/rich-text": "src/lib/rich-text/index.ts",
};

function publicComponents() {
    const config = ts.getParsedCommandLineOfConfigFile("tsconfig.lib.json", {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} });
    const program = ts.createProgram(Object.values(ENTRY_FILES), config.options);
    const checker = program.getTypeChecker();
    const out = {};
    const values = {};
    for (const [entry, file] of Object.entries(ENTRY_FILES)) {
        const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(file));
        values[entry] = checker
            .getExportsOfModule(moduleSymbol)
            .filter(s => (s.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(s) : s).flags & ts.SymbolFlags.Value)
            .map(s => s.name);
        out[entry] = values[entry].filter(name => /^[A-Z][a-z]/.test(name)).sort();
    }
    return { out, values };
}

const { out: exported, values: exportedValues } = publicComponents();
if (process.argv.includes("--list")) {
    for (const [entry, names] of Object.entries(exported)) console.log(`${entry} (${names.length}): ${names.join(" ")}`);
    process.exit(0);
}

const contract = JSON.parse(readFileSync("contract/components.json", "utf8"));
const problems = [];
const listed = new Map(contract.components.map(c => [`${c.entry}#${c.name}`, c]));
const internal = new Set(Object.keys(contract.internal ?? {}));
for (const [entry, names] of Object.entries(exported)) {
    for (const name of names) {
        if (!listed.has(`${entry}#${name}`) && !internal.has(name)) problems.push(`${entry} exports ${name}, which is not in contract/components.json`);
    }
}
for (const c of contract.components) {
    if (!exported[c.entry]?.includes(c.name)) problems.push(`contract lists ${c.name} under ${c.entry}, which does not export it`);
    if (!c.useFor) problems.push(`${c.name} has no useFor`);
}
// Helpers (non-component functions) must be value exports of the entry they are listed under.
for (const h of contract.helpers?.items ?? []) {
    if (!exportedValues[h.entry]?.includes(h.name)) problems.push(`contract helper ${h.name} is not exported by ${h.entry}`);
    if (!h.useFor) problems.push(`helper ${h.name} has no useFor`);
}
for (const [name, reason] of Object.entries(contract.internal ?? {})) {
    if (!reason) problems.push(`internal ${name} needs a reason`);
}
// One allow-list: COMPONENTS.md shows the same @mui/material names the ESLint preset enforces.
for (const [module, names] of Object.entries(contract.allowed ?? {})) {
    if (module.startsWith("$")) continue;
    const doc = readFileSync("COMPONENTS.md", "utf8");
    const m = doc.match(new RegExp(`<!-- allowed:${module.replace(/[/.]/g, "\\$&")} -->([\\s\\S]*?)<!-- /allowed -->`));
    if (!m) {
        problems.push(`COMPONENTS.md has no <!-- allowed:${module} --> list`);
        continue;
    }
    const inDoc = [...m[1].matchAll(/`([^`]+)`/g)].map(x => x[1]).sort();
    const want = [...names].sort();
    if (inDoc.join() !== want.join()) problems.push(`COMPONENTS.md allowed ${module} (${inDoc.join(", ")}) differs from the contract (${want.join(", ")})`);
}

if (problems.length) {
    console.error(problems.map(p => `  ${p}`).join("\n"));
    console.error(`FAIL  contract: ${problems.length} problem(s)`);
    process.exit(1);
}
console.log(`PASS  contract: ${contract.components.length} components, ${contract.helpers?.items?.length ?? 0} helpers, ${internal.size} internal`);
