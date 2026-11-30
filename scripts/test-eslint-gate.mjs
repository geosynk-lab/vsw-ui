#!/usr/bin/env node
/** Lints sample app code with the @geosynk/vsw-ui/eslint preset. Exit 1 if a case does not behave as expected. */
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
};
const IMPORT_RULES = new Set(["no-restricted-imports", "vsw-ui/mui-imports"]);

/** JSX hint cases: [code, rule that must warn, or null when nothing may warn]. */
const JSX = {
    "icon-only Button": ['const a = <Button icon="add" aria-label="Add" />;', "vsw-ui/no-icon-only-button"],
    "Button with text": ['const a = <Button icon="add">Add</Button>;', null],
    "native title on a div": ['const a = <div title="Full name">Full…</div>;', "vsw-ui/no-native-title"],
    "native title on Typography": ['const a = <Typography title="Full name">Full…</Typography>;', "vsw-ui/no-native-title"],
    "component title prop": ['const a = <PanelHeader title="Lots" />;', null],
    "iframe title (accessible name)": ['const a = <iframe title="Map" src="x" />;', null],
    "raw svg": ['const a = <svg viewBox="0 0 24 24"><path d="M0 0" /></svg>;', "vsw-ui/no-raw-svg"],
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
    const messages = (await lint(code)).filter(m => m.ruleId?.startsWith("vsw-ui/no-"));
    const ok = rule ? messages.some(m => m.ruleId === rule) : messages.length === 0;
    if (!ok) failures++;
    console.log(`${ok ? "ok  " : "FAIL"}  ${rule ? `warns ${rule.replace("vsw-ui/", "")} on` : "quiet on"} ${label}${!ok && messages[0] ? `: ${messages[0].ruleId}` : ""}`);
}
console.log(failures ? `FAIL  eslint gate: ${failures} case(s)` : "PASS  eslint gate");
process.exit(failures ? 1 : 0);
