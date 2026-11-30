import { defineConfig } from "vitest/config";

/** Unit and accessibility tests for the library (tests/unit). The screenshot test is separate: npm run test:screenshots. */
export default defineConfig({
    esbuild: { jsx: "automatic" },
    test: {
        environment: "jsdom",
        include: ["tests/unit/**/*.test.{ts,tsx}"],
        setupFiles: ["tests/unit/setup.ts"],
        // MUI transitions and popovers settle on timers; keep the default generous for CI machines.
        testTimeout: 15_000,
    },
});
