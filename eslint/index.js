/**
 * @geosynk/vsw-ui/eslint: flat-config preset for apps that use vsw-ui.
 *
 *   // eslint.config.js
 *   import vswUi from "@geosynk/vsw-ui/eslint";
 *   export default [...sdkConfig, ...vswUi];   // put it last: it owns no-restricted-imports
 *
 * Built from contract/components.json, so every blocked import names its vsw-ui replacement. It replaces the
 * SDK's no-restricted-imports entry (which pointed deep MUI imports at @vertigis/web/ui) and keeps that ban.
 */
import { readFileSync } from "node:fs";

const contract = JSON.parse(readFileSync(new URL("../contract/components.json", import.meta.url), "utf8"));

function restrictions() {
    const paths = [];
    const patterns = [];
    for (const c of contract.components) {
        const use = `Use ${c.name} from "${c.entry}" (${c.useFor}). See ${contract.package}/COMPONENTS.md.`;
        for (const r of c.replaces) {
            if (r.imports) {
                paths.push({ name: r.module, importNames: r.imports, message: use });
            } else {
                paths.push({ name: r.module, message: use });
                patterns.push({ group: [`${r.module}/*`], message: use });
            }
        }
    }
    patterns.push({
        group: ["@mui/material/*", "!@mui/material/styles"],
        message: `Import from "@mui/material" (layout and text only) or use a vsw-ui component. See ${contract.package}/COMPONENTS.md.`,
    });
    // The SDK base config bans these deep imports too. @vertigis/web/ui itself stays allowed for non-UI hooks
    // (useWatchAndRerender); the VertiGIS validator's BANNED_WEB_UI_IMPORT catches its UI controls.
    patterns.push({
        group: ["@vertigis/react-ui/*"],
        message: `VertiGIS React UI controls crash outside the host UI context; use the vsw-ui component instead. See ${contract.package}/COMPONENTS.md.`,
    });
    return { paths, patterns };
}

export const vswUiRestrictions = restrictions();

export default [
    {
        name: "@geosynk/vsw-ui/imports",
        files: ["**/*.{ts,tsx,js,jsx}"],
        rules: { "no-restricted-imports": ["error", vswUiRestrictions] },
    },
];
