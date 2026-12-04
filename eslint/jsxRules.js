/**
 * JSX rules of the @geosynk/vsw-ui/eslint preset: what an app can still get wrong without importing anything banned
 * (a hand-built button, a cosmetic `sx`, a heading size off the type scale).
 */
const nameOf = node => (node?.type === "JSXIdentifier" ? node.name : node?.type === "JSXMemberExpression" ? node.property.name : null);
const attr = (el, name) => el.attributes.find(a => a.type === "JSXAttribute" && a.name.name === name);
const literal = a => (a?.value?.type === "Literal" ? a.value.value : a?.value?.expression?.type === "Literal" ? a.value.expression.value : undefined);

/** Raw HTML controls and the vsw-ui component that replaces each. */
const RAW_CONTROLS = {
    button: "Button or IconButton",
    input: "TextField, NumberField, SearchField, Checkbox, Switch, Slider or FileField",
    select: "Select or SearchableSelect",
    textarea: "TextField multiline",
    table: 'DataTable, or DataGrid from "@geosynk/vsw-ui/data-grid"',
};

export const noRawControls = docs => ({
    meta: { type: "problem", docs: { description: "Use the vsw-ui control instead of a raw HTML one" }, schema: [] },
    create(context) {
        return {
            JSXOpeningElement(node) {
                const el = node.name.type === "JSXIdentifier" ? node.name.name : null;
                if (!el || !(el in RAW_CONTROLS)) return;
                if (el === "input" && literal(attr(node, "type")) === "hidden") return;
                context.report({ node, message: `Raw <${el}>: use ${RAW_CONTROLS[el]}, so size, focus ring and states match every other app. See ${docs}.` });
            },
        };
    },
});

/** Kept in step with BANNED_COSMETIC_PROPERTIES in scripts/verify_zero_cosmetic_sx.py. */
const SIDES = ["Top", "Bottom", "Left", "Right"];
const COSMETIC = new Set([
    "border", "borderWidth", "borderStyle", "borderColor",
    ...SIDES.flatMap(s => [`border${s}`, `border${s}Width`, `border${s}Style`, `border${s}Color`]),
    "outline", "outlineColor", "outlineWidth", "outlineStyle",
    "borderRadius", "borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius",
    "background", "backgroundColor", "bgcolor", "bgColor", "backgroundImage", "backgroundSize", "backgroundPosition", "backgroundRepeat", "backdropFilter",
    "boxShadow", "textShadow", "filter",
    "color", "textColor", "textDecoration", "textTransform", "fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing",
]);

const keyOf = p => (p.type !== "Property" || p.computed ? null : p.key.type === "Identifier" ? p.key.name : typeof p.key.value === "string" ? p.key.value : null);

/** Every cosmetic key in an object literal, also inside nested selectors, arrays, conditionals and arrow functions. */
function cosmeticKeys(node, found = []) {
    if (!node) return found;
    if (node.type === "ObjectExpression") {
        for (const p of node.properties) {
            const key = keyOf(p);
            if (key && COSMETIC.has(key)) found.push(p);
            else if (p.type === "Property") cosmeticKeys(p.value, found);
        }
    } else if (node.type === "ArrayExpression") node.elements.forEach(e => cosmeticKeys(e, found));
    else if (node.type === "ConditionalExpression") [node.consequent, node.alternate].forEach(e => cosmeticKeys(e, found));
    else if (node.type === "LogicalExpression") cosmeticKeys(node.right, found);
    else if (node.type === "ArrowFunctionExpression") cosmeticKeys(node.body, found);
    else if (node.type === "TSAsExpression" || node.type === "TSSatisfiesExpression") cosmeticKeys(node.expression, found);
    return found;
}

export const noCosmeticSx = docs => ({
    meta: { type: "problem", docs: { description: "sx and style are for layout; colours, borders and text styles come from the theme" }, schema: [] },
    create(context) {
        return {
            JSXAttribute(node) {
                const name = node.name.name;
                if ((name !== "sx" && name !== "style") || node.value?.type !== "JSXExpressionContainer") return;
                for (const p of cosmeticKeys(node.value.expression)) {
                    context.report({
                        node: p,
                        message: `Cosmetic "${keyOf(p)}" in ${name}: ${name} is for layout only. Use a vsw-ui component or prop (Typography variant / color, Paper, StatusBadge tone …) so the look comes from the theme. See ${docs}.`,
                    });
                }
            },
        };
    },
});

const OFF_SCALE = new Set(["h1", "h2", "h3", "h4"]);

export const typographyVariants = docs => ({
    meta: { type: "problem", docs: { description: "Typography variants on the vsw-ui type scale only" }, schema: [] },
    create(context) {
        return {
            JSXOpeningElement(node) {
                if (nameOf(node.name) !== "Typography") return;
                const variant = literal(attr(node, "variant"));
                if (OFF_SCALE.has(variant)) {
                    context.report({
                        node,
                        message: `Typography variant="${variant}" is not on the vsw-ui type scale: use h5 (panel title), h6 (dialog or card title), subtitle1 / subtitle2 (section and row titles), body1 / body2, caption, captionStrong or micro. See ${docs}.`,
                    });
                }
            },
        };
    },
});
