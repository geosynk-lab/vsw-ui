/**
 * @geosynk/vsw-ui/eslint: flat-config preset for apps that use vsw-ui.
 *
 *   // eslint.config.js
 *   import vswUi from "@geosynk/vsw-ui/eslint";
 *   export default [...sdkConfig, ...vswUi];   // put it last: it owns no-restricted-imports
 *
 * Built from contract/components.json, so every blocked import names its vsw-ui replacement. It replaces the
 * SDK's no-restricted-imports entry (which pointed deep MUI imports at @vertigis/web/ui) and keeps that ban.
 *
 * - `@mui/material` is an allow-list: only the layout and text primitives in `contract.allowed` (type imports pass).
 * - Other replaced libraries (icons, MUI X, react-table …) are blocked with the replacement named.
 * - Styling libraries (emotion, styled-components, @mui/system, `styled`) are blocked: the look lives in the vsw-ui theme.
 * - JSX errors: raw `<button>` / `<input>` / `<select>` / `<textarea>` / `<table>`, cosmetic keys in `sx` / `style`,
 *   Typography variants off the type scale (h1–h4).
 * - JSX hints (warnings): icon-only Button, native `title=`, raw `<svg>`. Raise them to "error" once an app is clean.
 */
import { readFileSync } from "node:fs";

import { noCosmeticSx, noRawControls, typographyVariants } from "./jsxRules.js";

const contract = JSON.parse(readFileSync(new URL("../contract/components.json", import.meta.url), "utf8"));
const MUI = "@mui/material";
const DOCS = `${contract.package}/COMPONENTS.md`;
const allowedMui = new Set(contract.allowed?.[MUI] ?? []);

/** Message per replaced @mui/material name, e.g. Button → "Use Button from @geosynk/vsw-ui (…)". */
const muiReplacement = new Map();

function restrictions() {
    const paths = [];
    const patterns = [];
    for (const c of contract.components) {
        const use = `Use ${c.name} from "${c.entry}" (${c.useFor}). See ${DOCS}.`;
        for (const r of c.replaces) {
            if (r.module === MUI && r.imports) {
                // Handled by vsw-ui/mui-imports, so an import gets one precise message instead of two.
                for (const name of r.imports) if (!muiReplacement.has(name)) muiReplacement.set(name, use);
            } else if (r.imports) {
                paths.push({ name: r.module, importNames: r.imports, message: use });
            } else {
                paths.push({ name: r.module, message: use });
                patterns.push({ group: [`${r.module}/*`], message: use });
            }
        }
    }
    // Styling libraries: a component styled in the app looks different in every app.
    const styling = `Do not style components in the app: use a vsw-ui component or prop, so the look comes from the vsw-ui theme. See ${DOCS}.`;
    for (const name of ["@emotion/styled", "@emotion/react", "@emotion/css", "@mui/system", "@mui/styled-engine", "styled-components"]) {
        paths.push({ name, message: styling });
    }
    paths.push({ name: "@mui/material/styles", importNames: ["styled", "alpha", "darken", "lighten", "experimentalStyled"], message: styling });
    patterns.push({
        group: ["@mui/material/*", "!@mui/material/styles"],
        message: `Import from "@mui/material" (layout and text only) or use a vsw-ui component. See ${DOCS}.`,
    });
    // The SDK base config bans these deep imports too. @vertigis/web/ui itself stays allowed for non-UI hooks
    // (useWatchAndRerender); the VertiGIS validator's BANNED_WEB_UI_IMPORT catches its UI controls.
    patterns.push({
        group: ["@vertigis/react-ui/*"],
        message: `VertiGIS React UI controls crash outside the host UI context; use the vsw-ui component instead. See ${DOCS}.`,
    });
    return { paths, patterns };
}

export const vswUiRestrictions = restrictions();

const nameOf = node => (node?.type === "JSXIdentifier" ? node.name : node?.type === "JSXMemberExpression" ? node.property.name : null);

const muiImports = {
    meta: { type: "problem", docs: { description: "Allow only layout and text primitives from @mui/material" }, schema: [] },
    create(context) {
        return {
            ImportDeclaration(node) {
                if (node.source.value !== MUI || node.importKind === "type") return;
                for (const s of node.specifiers) {
                    if (s.type !== "ImportSpecifier") {
                        context.report({ node: s, message: `Import named layout primitives from "${MUI}" (${[...allowedMui].join(", ")}), not the whole package. See ${DOCS}.` });
                        continue;
                    }
                    if (s.importKind === "type") continue;
                    const name = s.imported.name ?? s.imported.value;
                    const replacement = muiReplacement.get(name);
                    if (replacement) context.report({ node: s, message: replacement });
                    else if (!allowedMui.has(name)) {
                        context.report({
                            node: s,
                            message: `${name} from "${MUI}" is not on the vsw-ui allow-list (${[...allowedMui].join(", ")}). Use a vsw-ui component, or ask for one to be added. See ${DOCS}.`,
                        });
                    }
                }
            },
        };
    },
};

const noIconOnlyButton = {
    meta: { type: "suggestion", docs: { description: "A button with only an icon is an IconButton" }, schema: [] },
    create(context) {
        return {
            JSXElement(node) {
                if (nameOf(node.openingElement.name) !== "Button") return;
                const hasText = node.children.some(c => c.type !== "JSXText" || c.value.trim() !== "");
                if (!hasText) {
                    context.report({ node: node.openingElement, message: `Button without text: use IconButton (label becomes the tooltip and the accessible name; open / endIcon for a menu). See ${DOCS}.` });
                }
            },
        };
    },
};

/** title= reaches the DOM on these and becomes a native tooltip that touch and keyboard users never see. */
const titleTargets = new Set([...allowedMui, "Button", "ButtonBase", "TableCell", "Chip", "CardActionArea", "ListItemButton"]);
titleTargets.delete("Tooltip"); // its title is the tooltip content
const noNativeTitle = {
    meta: { type: "suggestion", docs: { description: "Use Tooltip (or TruncatedText) instead of the native title attribute" }, schema: [] },
    create(context) {
        return {
            JSXAttribute(node) {
                if (node.name.name !== "title") return;
                const el = nameOf(node.parent.name);
                // iframe and abbr need title for their accessible name / expansion.
                const intrinsic = el && /^[a-z]/.test(el) && el !== "iframe" && el !== "abbr";
                if (intrinsic || titleTargets.has(el)) {
                    context.report({ node, message: `Native title= is a hover-only tooltip (no touch, no keyboard): use Tooltip, or TruncatedText for clipped text. See ${DOCS}.` });
                }
            },
        };
    },
};

const noRawSvg = {
    meta: { type: "suggestion", docs: { description: "Draw icons with Icon / registerIcons" }, schema: [] },
    create(context) {
        return {
            JSXOpeningElement(node) {
                if (nameOf(node.name) === "svg") {
                    context.report({ node, message: `Raw <svg> in app code: use <Icon name="…" />, or registerIcons() for a domain icon so size and colour follow the theme. See ${DOCS}.` });
                }
            },
        };
    },
};

export const vswUiPlugin = {
    meta: { name: "@geosynk/vsw-ui" },
    rules: {
        "mui-imports": muiImports,
        "no-icon-only-button": noIconOnlyButton,
        "no-native-title": noNativeTitle,
        "no-raw-svg": noRawSvg,
        "no-raw-controls": noRawControls(DOCS),
        "no-cosmetic-sx": noCosmeticSx(DOCS),
        "typography-variants": typographyVariants(DOCS),
    },
};

export default [
    {
        name: "@geosynk/vsw-ui/imports",
        files: ["**/*.{ts,tsx,js,jsx}"],
        plugins: { "vsw-ui": vswUiPlugin },
        rules: {
            "no-restricted-imports": ["error", vswUiRestrictions],
            "vsw-ui/mui-imports": "error",
            "vsw-ui/no-raw-controls": "error",
            "vsw-ui/no-cosmetic-sx": "error",
            "vsw-ui/typography-variants": "error",
            "vsw-ui/no-icon-only-button": "warn",
            "vsw-ui/no-native-title": "warn",
            "vsw-ui/no-raw-svg": "warn",
        },
    },
];
