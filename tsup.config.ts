import { defineConfig } from "tsup";

/**
 * Library build for @geosynk/vsw-ui (separate from the showcase webpack build).
 * One ESM bundle per entry point; shared code is split into chunks so every entry sees the same theme module.
 * Every dependency and peer stays external, so the app supplies MUI, emotion and React.
 * Type declarations come from `tsc -p tsconfig.lib.json`.
 */
export default defineConfig({
    entry: {
        index: "src/lib/index.ts",
        "data-grid/index": "src/lib/data-grid/index.ts",
        "advanced-table/index": "src/lib/advanced-table/index.ts",
        "charts/index": "src/lib/charts/index.ts",
        "color/index": "src/lib/color/index.ts",
        "rich-text/index": "src/lib/rich-text/index.ts",
    },
    format: ["esm"],
    target: "es2022",
    splitting: true,
    sourcemap: true,
    clean: true,
    dts: false,
    treeshake: true,
    outDir: "dist",
    tsconfig: "tsconfig.lib.json",
});
