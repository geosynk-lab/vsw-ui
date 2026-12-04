import { Typography } from "@mui/material";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { ChainageRow, ChainageRuler, ChainageTrack, DataTable, LoadingScreen, Slider, TEXT_ROLE, ToggleGroup } from "../../src/lib";
import { AdvancedTable, useAdvancedTable, getCoreRowModel } from "../../src/lib/advanced-table";
import type { ColumnDef } from "../../src/lib/advanced-table";
import { DataGrid } from "../../src/lib/data-grid";
import { bucketStripSegments } from "../../src/lib/components/feedback/loadingStrip";

describe("ToggleGroup ariaLabel / separate (0.16.0)", () => {
    it("ariaLabel names the option and the tooltip describes it; separate variant (axe clean)", async () => {
        const onChange = vi.fn();
        const { container } = renderUi(
            <ToggleGroup
                label="Dock height"
                variant="separate"
                value={"s" as "s" | "m" | "l"}
                onChange={onChange}
                options={[
                    { value: "s", preview: <span>S</span>, ariaLabel: "Small dock height", tooltip: "240 px" },
                    { value: "m", preview: <span>M</span>, ariaLabel: "Medium dock height" },
                    { value: "l", label: "L", ariaLabel: "Large dock height" },
                ]}
            />
        );
        expect(container.querySelector(".vsui-toggle-group")?.className).toContain("vsui-toggle-separate");
        const small = screen.getByRole("button", { name: "Small dock height" });
        await userEvent.hover(small);
        expect((await screen.findByRole("tooltip")).textContent).toContain("240 px");
        expect(small.getAttribute("aria-describedby")).toBeTruthy();
        await userEvent.click(screen.getByRole("button", { name: "Large dock height" }));
        expect(onChange).toHaveBeenCalledWith("l");
        await expectNoAxeViolations();
    });
});

describe("Slider valueDisplay inline / none (0.16.0)", () => {
    it("inline: label, track and value on one row; the thumb is named by the label", () => {
        const { container } = renderUi(<Slider label="Opacity" value={40} onChange={vi.fn()} min={0} max={100} valueDisplay="inline" format={n => `${n}%`} labelWidth={80} />);
        const row = container.querySelector<HTMLElement>(".vsui-slider-inline");
        expect(row?.textContent).toContain("Opacity");
        expect(row?.querySelector(".vsui-slider-inline-value")?.textContent).toBe("40%");
        expect(screen.getByRole("slider", { name: "Opacity" })).toBeTruthy();
    });

    it("none: label only, no value text", () => {
        renderUi(<Slider label="Width" value={4} onChange={vi.fn()} min={0} max={10} valueDisplay="none" format={n => `${n} px`} />);
        expect(screen.getByRole("slider", { name: "Width" })).toBeTruthy();
        // Only the thumb's own value label (shown while dragging) carries the value.
        expect(screen.queryAllByText("4 px").every(el => el.closest(".MuiSlider-root"))).toBe(true);
    });
});

describe("Column align center (0.16.0)", () => {
    type Row = { id: string; code: string };
    const rows: Row[] = [{ id: "1", code: "AC" }];

    it("DataTable centres the column", () => {
        renderUi(<DataTable<Row> label="T" rows={rows} rowKey={r => r.id} columns={[{ key: "code", header: "Code", align: "center" }]} />);
        expect(screen.getByRole("columnheader", { name: "Code" }).className).toContain("alignCenter");
        expect(screen.getByRole("cell", { name: "AC" }).className).toContain("alignCenter");
    });

    it("DataGrid column align center (header cell and its content)", () => {
        renderUi(<DataGrid<Row> label="G" rows={rows} rowKey={r => r.id} columns={[{ id: "code", header: "Code", value: r => r.code, align: "center", filter: "none" }]} />);
        const header = screen.getAllByRole("columnheader").find(h => h.textContent?.includes("Code")) as HTMLElement;
        expect(header.className).toContain("alignCenter");
        const content = screen.getByText("Code").closest(".MuiBox-root") as HTMLElement;
        expect(getComputedStyle(content).justifyContent).toBe("center");
    });

    it("AdvancedTable meta align center", () => {
        const columns: ColumnDef<Row>[] = [{ accessorKey: "code", header: "Code", meta: { align: "center" } }];
        function Demo(): React.ReactElement {
            const table = useAdvancedTable({ data: rows, columns, getRowId: r => r.id, getCoreRowModel: getCoreRowModel() });
            return <AdvancedTable table={table} label="A" virtual={false} />;
        }
        renderUi(<Demo />);
        expect(screen.getByRole("cell", { name: "AC" }).className).toContain("alignCenter");
    });
});

describe("LoadingScreen options (0.16.0)", () => {
    const failedSteps = [
        { id: "a", label: "Lots", status: "received" as const },
        { id: "b", label: "Tests", status: "error" as const },
    ];

    it("worst fold keeps one failure in a run; majority keeps the common colour", () => {
        const run = [{ color: { status: "good" as const } }, { color: { status: "critical" as const } }, { color: { status: "good" as const } }, {}];
        expect(bucketStripSegments(run, 1, "worst")[0].color).toEqual({ status: "critical" });
        expect(bucketStripSegments(run, 1)[0].color).toEqual({ status: "good" });
        expect(bucketStripSegments([{ color: { tone: "warning" } }, { color: { status: "good" } }], 1, "worst")[0].color).toEqual({ tone: "warning" });
    });

    it("failureFigure percent and retry beside the heading (axe clean)", async () => {
        const onRetry = vi.fn();
        const { container } = renderUi(<LoadingScreen steps={failedSteps} failureFigure="percent" retryPlacement="heading" onRetry={onRetry} figureMotion="eased" />);
        expect(container.querySelector(".vsui-ls-num")?.textContent).toBe("50");
        expect(container.querySelector(".vsui-ls-unit")?.textContent).toBe("%");
        const retry = screen.getByRole("button", { name: "Retry" });
        expect(retry.closest("div")?.parentElement?.contains(screen.getByRole("heading", { name: "Failed to load" }))).toBe(true);
        await userEvent.click(retry);
        expect(onRetry).toHaveBeenCalled();
        await expectNoAxeViolations();
    });

    it("defaults keep the count figure", () => {
        const { container } = renderUi(<LoadingScreen steps={failedSteps} onRetry={vi.fn()} />);
        expect(container.querySelector(".vsui-ls-num")?.textContent).toBe("1");
        expect(container.querySelector(".vsui-ls-unit")?.textContent).toBe("/2");
    });
});

describe("Chainage additions (0.16.0)", () => {
    it("ChainageTrack height overrides size", () => {
        renderUi(<ChainageTrack min={0} max={100} segments={[]} size="sm" height={40} ariaLabel="Track" />);
        expect(screen.getByRole("group", { name: "Track" }).style.height).toBe("40px");
    });

    it("ChainageRow tooltip makes the title focusable; titleAlign track moves it to the track column (axe clean)", async () => {
        const { container } = renderUi(
            <>
                <ChainageRow title="AC14" tooltip="40 mm asphalt" labelWidth={120}>
                    <ChainageTrack min={0} max={100} segments={[]} ariaLabel="AC14 track" />
                </ChainageRow>
                <ChainageRow title="Layers" variant="group" titleAlign="track" labelWidth={120} />
            </>
        );
        const title = screen.getByRole("group", { name: "AC14" });
        expect(title.tabIndex).toBe(0);
        await userEvent.hover(title);
        expect(await screen.findByText("40 mm asphalt")).toBeTruthy();
        const group = container.querySelector("[data-title-align='track']");
        expect(group?.querySelector(".vsui-chainage-row-label")?.textContent).toBe("");
        expect(group?.querySelector(".vsui-chainage-row-track-title")?.textContent).toBe("Layers");
        await expectNoAxeViolations();
    });

    it("ChainageRuler label and tickPlacement above", () => {
        const { container } = renderUi(<ChainageRuler min={0} max={100} ticks={[0, 50, 100]} labelWidth={120} label="Chainage (m)" tickPlacement="above" startLabel="Start" />);
        expect(container.querySelector(".vsui-chainage-row-label")?.textContent).toBe("Chainage (m)");
        expect(container.querySelector<HTMLElement>(".vsui-chainage-ticks")?.dataset.placement).toBe("above");
        const track = container.querySelector(".vsui-chainage-row-track");
        expect(track?.firstElementChild?.className).toContain("vsui-chainage-ends");
    });
});

describe("captionStrong (0.16.0)", () => {
    it("is a caption-size, semibold variant on the type scale", () => {
        renderUi(<Typography variant="captionStrong">Pass</Typography>);
        const el = screen.getByText("Pass");
        expect(el.tagName).toBe("SPAN");
        expect(getComputedStyle(el).fontWeight).toBe("600");
        expect(getComputedStyle(el).fontSize).toContain("12px");
        expect(TEXT_ROLE.metaStrong).toBe("captionStrong");
    });
});
