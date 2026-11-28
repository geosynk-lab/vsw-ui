#!/usr/bin/env node
/**
 * Screenshot test for the showcase: every section in light and dark, compared with committed baselines.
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
const MASK = "[role=progressbar], .MuiSkeleton-root, .MuiCircularProgress-root, .MuiLinearProgress-root";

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
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
await page.goto(URL_, { timeout: 180_000 });
const frame = await showcaseFrame(page);
// The VertiGIS licence notice is a host Snackbar, not part of vsw-ui.
await frame.addStyleTag({ content: ".MuiSnackbar-root { display: none !important; }" });
mkdirSync(DIR, { recursive: true });
mkdirSync(ACTUAL, { recursive: true });

let failures = 0, checked = 0;
for (const theme of ["Light", "Dark"]) {
    await frame.getByRole("button", { name: theme, exact: true }).first().click();
    await page.waitForTimeout(800);
    const ids = await frame.locator("section.vsui-showcase-section").evaluateAll(list => list.map(s => s.id).filter(Boolean));
    for (const id of ids) {
        // Show only this section and size the viewport to it, so nothing scrolls inside the showcase container.
        await frame.evaluate(only => document.querySelectorAll("section.vsui-showcase-section")
            .forEach(s => { s.style.display = s.id === only ? "" : "none"; }), id);
        const section = frame.locator(`section#${id}`);
        const box = await section.evaluate(s => { const r = s.getBoundingClientRect(); return { top: r.top, height: r.height }; });
        await page.setViewportSize({ width: 1400, height: Math.ceil(box.top + box.height) + 40 });
        await page.waitForTimeout(500);
        const png = await section.screenshot({ animations: "disabled", caret: "hide", mask: [frame.locator(MASK)] });
        const name = `${theme.toLowerCase()}-${id}.png`;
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
