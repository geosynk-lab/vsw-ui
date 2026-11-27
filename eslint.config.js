import { defineConfig, globalIgnores } from "eslint/config";
import baseConfig from "@vertigis/web-sdk/config/eslint.config.js";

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
    }
]);