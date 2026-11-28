import { defineConfig, globalIgnores } from "eslint/config";
import baseConfig from "@vertigis/web-sdk/config/eslint.config.js";

import vswUi from "./eslint/index.js";

export default defineConfig([
    globalIgnores(["**/*.js", "**/*.d.ts"]),
    baseConfig,
    {
        // Add your custom rules or other eslint config overrides here.
        rules: {}
    },
    {
        // vsw-ui owns the MUI theme (implementation_plan.md, decision D4), so its package code may use MUI subpaths.
        files: ["src/lib/**/*.{ts,tsx}"],
        rules: { "no-restricted-imports": "off" }
    },
    // The showcase is an app built on the library: hold it to the same import gate apps get.
    ...vswUi.map(config => ({ ...config, files: ["src/showcase/**/*.{ts,tsx}"] }))
]);