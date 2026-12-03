#!/usr/bin/env node
/** Lints sample app code with the @geosynk/vsw-ui/eslint preset. Exit 1 if a case does not behave as expected. */
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

import { ESLint } from "eslint";
import tsParser from "@typescript-eslint/parser";

import vswUi from "../eslint/index.js";

/** Import cases: an error from no-restricted-imports or vsw-ui/mui-imports is expected for BAD, none for GOOD. */
const BAD = {
    "MUI X DataGrid": 'import { DataGrid } from "@mui/x-data-grid";',
    "MUI Button": 'import { Button } from "@mui/material";',
    "aliased MUI IconButton": 'import { IconButton as Btn } from "@mui/material";',
    "deep MUI import": 'import Button from "@mui/material/Button";',
    "icon library": 'import AddIcon from "@mui/icons-material/Add";',
    "date pickers": 'import { DatePicker } from "@mui/x-date-pickers/DatePicker";',
    "own theme": 'import { createTheme } from "@mui/material/styles";',
    "hand-built table": 'import { useReactTable } from "@tanstack/react-table";',
    "MUI Avatar (not on the allow-list)": 'import { Avatar } from "@mui/material";',
    "MUI Fab": 'import { Fab } from "@mui/material";',
    "MUI Modal": 'import { Modal } from "@mui/material";',
    "MUI GlobalStyles": 'import { GlobalStyles } from "@mui/material";',
    "whole MUI namespace": 'import * as Mui from "@mui/material";',
    "emotion styled": 'import styled from "@emotion/styled";',
    "emotion css prop": 'import { css } from "@emotion/react";',
    "MUI system": 'import { Box } from "@mui/system";',
    "MUI styled": 'import { styled } from "@mui/material/styles";',
    "third-party toast": 'import { toast } from "react-toastify";',
    "third-party grid": 'import { AgGridReact } from "ag-grid-react";',
    "third-party chart": 'import { LineChart } from "recharts";',
    "third-party date picker": 'import DatePicker from "react-datepicker";',
};
const GOOD = {
    "vsw-ui DataGrid": 'import { DataGrid } from "@geosynk/vsw-ui/data-grid";',
    "vsw-ui controls": 'import { Button, IconButton, Icon } from "@geosynk/vsw-ui";',
    "domain lucide icon": 'import { Cloud } from "lucide-react";',
    "MUI layout": 'import { Box, Stack, Typography, Tooltip, Paper, Divider } from "@mui/material";',
    "MUI type import": 'import type { Theme, SxProps } from "@mui/material";',
    "MUI type specifier": 'import { Box, type SxProps } from "@mui/material";',
    "MUI styles hook": 'import { useTheme } from "@mui/material/styles";',
    "SDK hook": 'import { useWatchAndRerender } from "@vertigis/web/ui";',
    "nivo chart inside ChartCard": 'import { ResponsiveLine } from "@nivo/line";',
};
const IMPORT_RULES = new Set(["no-restricted-imports", "vsw-ui/mui-imports"]);

/** JSX hint cases: [code, rule that must warn, or null when nothing may warn]. */
const JSX = {
    "icon-only Button": ['const a = <Button icon="add" aria-label="Add" />;', "vsw-ui/no-icon-only-button"],
    "Button with text": ['const a = <Button icon="add">Add</Button>;', null],
    "native title on a div": ['const a = <div title="Full name">Full…</div>;', "vsw-ui/no-native-title"],
    "native title on Typography": ['const a = <Typography title="Full name">Full…</Typography>;', "vsw-ui/no-native-title"],
    "Tooltip title (its content)": ['const a = <Tooltip title="Full name"><span>Full…</span></Tooltip>;', null],
    "component title prop": ['const a = <PanelHeader title="Lots" />;', null],
    "iframe title (accessible name)": ['const a = <iframe title="Map" src="x" />;', null],
    "raw svg": ['const a = <svg viewBox="0 0 24 24"><path d="M0 0" /></svg>;', "vsw-ui/no-raw-svg"],
    "raw button": ['const a = <button onClick={go}>Save</button>;', "vsw-ui/no-raw-controls"],
    "raw input": ['const a = <input value={v} onChange={set} />;', "vsw-ui/no-raw-controls"],
    "raw table": ["const a = <table><tbody /></table>;", "vsw-ui/no-raw-controls"],
    "hidden input": ['const a = <input type="hidden" name="id" value="1" />;', null],
    "cosmetic sx": ['const a = <Box sx={{ display: "flex", bgcolor: "red", borderRadius: 2 }} />;', "vsw-ui/no-cosmetic-sx"],
    "cosmetic sx in a nested selector": ['const a = <Box sx={{ "&:hover": { color: "blue" } }} />;', "vsw-ui/no-cosmetic-sx"],
    "cosmetic style": ['const a = <div style={{ fontSize: 11 }} />;', "vsw-ui/no-cosmetic-sx"],
    "layout sx": ['const a = <Box sx={{ display: "flex", gap: 1, minWidth: 0, overflow: "auto" }} />;', null],
    "functional style": ['const a = <img style={{ width: "100%" }} alt="" src={src} />;', null],
    "off-scale heading": ['const a = <Typography variant="h3">Title</Typography>;', "vsw-ui/typography-variants"],
    "on-scale heading": ['const a = <Typography variant="h6">Title</Typography>;', null],
};

const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [{ languageOptions: { parser: tsParser, parserOptions: { ecmaFeatures: { jsx: true } } } }, ...vswUi],
});
let failures = 0;
const lint = async code => (await eslint.lintText(code, { filePath: "src/components/Sample.tsx" }))[0].messages;

for (const [cases, wantError] of [[BAD, true], [GOOD, false]]) {
    for (const [label, code] of Object.entries(cases)) {
        const messages = (await lint(code)).filter(m => IMPORT_RULES.has(m.ruleId));
        const ok = wantError ? messages.length > 0 : messages.length === 0;
        if (!ok) failures++;
        console.log(`${ok ? "ok  " : "FAIL"}  ${wantError ? "blocks" : "allows"} ${label}${messages[0] ? `: ${messages[0].message.slice(0, 90)}` : ""}`);
    }
}
for (const [label, [code, rule]] of Object.entries(JSX)) {
    const messages = (await lint(code)).filter(m => m.ruleId?.startsWith("vsw-ui/no-") || m.ruleId === "vsw-ui/typography-variants");
    const ok = rule ? messages.some(m => m.ruleId === rule) : messages.length === 0;
    if (!ok) failures++;
    console.log(`${ok ? "ok  " : "FAIL"}  ${rule ? `reports ${rule.replace("vsw-ui/", "")} on` : "quiet on"} ${label}${!ok && messages[0] ? `: ${messages[0].ruleId}` : ""}`);
}
// The vsw-ui-check command must run, print a verdict and fail, also when reached through a symlink (as pnpm does).
{
    const dir = mkdtempSync(join(tmpdir(), "vsw-ui-check-"));
    mkdirSync(join(dir, "src"));
    writeFileSync(join(dir, "src", "Bad.tsx"), 'import { Button } from "@mui/material";\nexport const a = <button>x</button>;\n');
    writeFileSync(join(dir, "src", "Bad.test.tsx"), "export const b = <table />;\n"); // test files are skipped
    const link = join(dir, "linked-check.mjs");
    symlinkSync(resolve("eslint/check.mjs"), link);
    for (const [label, script] of [["direct", resolve("eslint/check.mjs")], ["through a symlink", link]]) {
        const run = spawnSync(process.execPath, [script, join(dir, "src")], { encoding: "utf8" });
        const ok = run.status === 1 && /FAIL {2}vsw-ui-check: 2 error\(s\)/.test(run.stdout);
        if (!ok) failures++;
        console.log(`${ok ? "ok  " : "FAIL"}  vsw-ui-check ${label} exits 1 and reports 2 errors${ok ? "" : `: status ${run.status}, output "${run.stdout.trim().split("\n").pop() ?? ""}"`}`);
    }
    rmSync(dir, { recursive: true, force: true });
}
console.log(failures ? `FAIL  eslint gate: ${failures} case(s)` : "PASS  eslint gate");
process.exit(failures ? 1 : 0);
