#!/usr/bin/env node
/** Lints sample app code with the @geosynk/vsw-ui/eslint preset. Exit 1 if a case does not behave as expected. */
import { ESLint } from "eslint";
import tsParser from "@typescript-eslint/parser";

import vswUi from "../eslint/index.js";

const BAD = {
    "MUI X DataGrid": 'import { DataGrid } from "@mui/x-data-grid";',
    "MUI Button": 'import { Button } from "@mui/material";',
    "aliased MUI IconButton": 'import { IconButton as Btn } from "@mui/material";',
    "deep MUI import": 'import Button from "@mui/material/Button";',
    "icon library": 'import AddIcon from "@mui/icons-material/Add";',
    "date pickers": 'import { DatePicker } from "@mui/x-date-pickers/DatePicker";',
    "own theme": 'import { createTheme } from "@mui/material/styles";',
    "hand-built table": 'import { useReactTable } from "@tanstack/react-table";',
};
const GOOD = {
    "vsw-ui DataGrid": 'import { DataGrid } from "@geosynk/vsw-ui/data-grid";',
    "vsw-ui controls": 'import { Button, IconButton, Icon } from "@geosynk/vsw-ui";',
    "domain lucide icon": 'import { Cloud } from "lucide-react";',
    "MUI layout": 'import { Box, Stack, Typography, Tooltip } from "@mui/material";',
    "MUI styles hook": 'import { useTheme } from "@mui/material/styles";',
    "SDK hook": 'import { useWatchAndRerender } from "@vertigis/web/ui";',
};

const eslint = new ESLint({
    overrideConfigFile: true,
    overrideConfig: [{ languageOptions: { parser: tsParser } }, ...vswUi],
});
let failures = 0;
for (const [cases, wantError] of [[BAD, true], [GOOD, false]]) {
    for (const [label, code] of Object.entries(cases)) {
        const [result] = await eslint.lintText(code, { filePath: "src/components/Sample.tsx" });
        const messages = result.messages.filter(m => m.ruleId === "no-restricted-imports");
        const ok = wantError ? messages.length > 0 : messages.length === 0;
        if (!ok) failures++;
        console.log(`${ok ? "ok  " : "FAIL"}  ${wantError ? "blocks" : "allows"} ${label}${messages[0] ? `: ${messages[0].message.slice(0, 90)}` : ""}`);
    }
}
console.log(failures ? `FAIL  eslint gate: ${failures} case(s)` : "PASS  eslint gate");
process.exit(failures ? 1 : 0);
