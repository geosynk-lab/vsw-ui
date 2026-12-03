#!/usr/bin/env node
/**
 * Screenshot test for the showcase: every section in light and dark, plus touch-density and narrow-width runs of the
 * sections where size matters, compared with committed baselines.
 * Needs the showcase running (DEV_HTTP=1 PORT=3011 npm start). No extra packages: Chromium comes from
 * playwright-chromium, and images are compared inside Chromium on a canvas.
 *
 *   node scripts/screenshots.mjs            compare with tests/screenshots/*.png (exit 1 on a difference)
 *   node scripts/screenshots.mjs --update   write new baselines
 *   SHOWCASE_URL=http://host:port ...       another showcase URL
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { chromium } from "playwright-chromium";

const URL_ = process.env.SHOWCASE_URL ?? "http://localhost:3011/";
const DIR = "tests/screenshots";
const ACTUAL = `${DIR}/__actual__`;
const UPDATE = process.argv.includes("--update");
const TOLERANCE = 24; // per colour channel, 0-255: absorbs anti-aliasing
const MAX_DIFF_PIXELS = 10; // identical runs differ by 0-2 px; a real change (a 4px badge) moves hundreds
// Only what moves: determinate progress bars are compared, so their tone colours cannot regress unseen.
const MASK = ".MuiSkeleton-root, .MuiCircularProgress-indeterminate, .MuiLinearProgress-indeterminate, .MuiLinearProgress-query, .MuiLinearProgress-buffer";
/**
 * The runs. Light and dark cover every section. Touch (44px targets) and narrow (a 360px side panel) cover the
 * sections where size and wrapping matter, so density and narrow layouts cannot regress unseen either.
 */
const RUNS = [
    { prefix: "light", theme: "Light" },
    { prefix: "dark", theme: "Dark" },
    { prefix: "touch", theme: "Light", density: "Touch", only: ["buttons", "inputs", "structure", "data-grid", "advanced-table", "templates"] },
    { prefix: "narrow", theme: "Light", width: 360, only: ["templates", "inputs", "feedback", "structure"] },
];
const WIDTH = 1400;

async function showcaseFrame(page) {
    for (let waited = 0; waited < 180_000; waited += 2_000) {
        for (const frame of page.frames()) {
            if (await frame.locator("section.vsui-showcase-section").count().catch(() => 0)) return frame;
        }
        await page.waitForTimeout(2_000);
    }
    throw new Error(`showcase did not render at ${URL_} within 3 minutes (is the dev server running?)`);
}

async function compare(page, baselinePng, actualPng) {
    return page.evaluate(
        async ([a, b, tolerance]) => {
            const load = src => new Promise((ok, fail) => { const img = new Image(); img.onload = () => ok(img); img.onerror = fail; img.src = src; });
            const [x, y] = await Promise.all([load(a), load(b)]);
            if (x.width !== y.width || x.height !== y.height) return { diff: Infinity, note: `size ${x.width}x${x.height} -> ${y.width}x${y.height}` };
            const pixels = img => { const c = new OffscreenCanvas(img.width, img.height); const g = c.getContext("2d"); g.drawImage(img, 0, 0); return g.getImageData(0, 0, img.width, img.height).data; };
            const p = pixels(x), q = pixels(y);
            let diff = 0;
            for (let i = 0; i < p.length; i += 4) {
                if (Math.abs(p[i] - q[i]) > tolerance || Math.abs(p[i + 1] - q[i + 1]) > tolerance || Math.abs(p[i + 2] - q[i + 2]) > tolerance) diff++;
            }
            return { diff, note: `${diff} px differ` };
        },
        [`data:image/png;base64,${baselinePng.toString("base64")}`, `data:image/png;base64,${actualPng.toString("base64")}`, TOLERANCE],
    );
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: WIDTH, height: 900 } });
await page.goto(URL_, { timeout: 180_000 });
const frame = await showcaseFrame(page);
// The VertiGIS licence notice is a host Snackbar, not part of vsw-ui.
await frame.addStyleTag({ content: ".MuiSnackbar-root { display: none !important; }" });
mkdirSync(DIR, { recursive: true });
mkdirSync(ACTUAL, { recursive: true });

let failures = 0, checked = 0;
const press = name => frame.getByRole("button", { name, exact: true }).first().click();
for (const { prefix, theme, density = "Auto", width = WIDTH, only } of RUNS) {
    await page.setViewportSize({ width: WIDTH, height: 900 }); // the top bar's toggles need the wide layout
    await press(theme);
    await press(density);
    await page.waitForTimeout(800);
    const all = await frame.locator("section.vsui-showcase-section").evaluateAll(list => list.map(s => s.id).filter(Boolean));
    for (const id of all.filter(i => !only || only.includes(i))) {
        // Show only this section and size the viewport to it, so nothing scrolls inside the showcase container.
        await frame.evaluate(only => document.querySelectorAll("section.vsui-showcase-section")
            .forEach(s => { s.style.display = s.id === only ? "" : "none"; }), id);
        const section = frame.locator(`section#${id}`);
        const box = await section.evaluate(s => { const r = s.getBoundingClientRect(); return { top: r.top, height: r.height }; });
        await page.setViewportSize({ width, height: Math.ceil(box.top + box.height) + 40 });
        await page.waitForTimeout(500);
        if (width !== WIDTH) {
            // The section reflows at the new width: measure it again so the whole section is in the viewport.
            const narrow = await section.evaluate(el => { const r = el.getBoundingClientRect(); return r.top + r.height; });
            await page.setViewportSize({ width, height: Math.ceil(narrow) + 40 });
            await page.waitForTimeout(500);
        }
        const png = await section.screenshot({ animations: "disabled", caret: "hide", mask: [frame.locator(MASK)] });
        const name = `${prefix}-${id}.png`;
        checked++;
        if (UPDATE || !existsSync(`${DIR}/${name}`)) {
            writeFileSync(`${DIR}/${name}`, png);
            console.log(`wrote  ${name}`);
            continue;
        }
        const { diff, note } = await compare(page, readFileSync(`${DIR}/${name}`), png);
        const ok = diff <= MAX_DIFF_PIXELS;
        if (!ok) { failures++; writeFileSync(`${ACTUAL}/${name}`, png); }
        console.log(`${ok ? "ok    " : "DIFF  "}${name}  ${note}`);
    }
}
await frame.evaluate(() => document.querySelectorAll("section.vsui-showcase-section").forEach(s => { s.style.display = ""; }));
await browser.close();
console.log(failures ? `FAIL  screenshots: ${failures} of ${checked} differ (new images in ${ACTUAL})` : `PASS  screenshots: ${checked} sections`);
process.exit(failures ? 1 : 0);
