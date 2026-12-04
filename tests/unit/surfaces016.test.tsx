import { fireEvent, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { expectNoAxeViolations, renderUi } from "./render";
import { DockPanel, HighlightText, Icon, ListRow, Pager, Section, StatGrid, StatusBadge, SurfaceCard } from "../../src/lib";

describe("SurfaceCard (0.16.0)", () => {
    it("is one named button with a tone stripe and the selected tint; keyboard and modifier clicks reach onClick (axe clean)", async () => {
        const onClick = vi.fn();
        const { container } = renderUi(
            <SurfaceCard statusStripe="error" selected onClick={onClick} ariaLabel="Lot 12, failed" actions={<button type="button">Zoom</button>}>
                <span>Custom layout</span>
            </SurfaceCard>
        );
        const card = container.querySelector<HTMLElement>(".vsui-surface-card");
        expect(card?.className).toContain("vsui-stripe-error");
        expect(card?.className).toContain("vsui-selected");
        expect(card?.className).toContain("vsui-clickable");
        expect(card?.dataset.selectedStyle).toBe("tint");
        const hit = screen.getByRole("button", { name: "Lot 12, failed, selected" });
        expect(hit.getAttribute("aria-current")).toBeNull();
        fireEvent.click(hit, { shiftKey: true });
        expect(onClick.mock.calls[0][0].shiftKey).toBe(true);
        hit.focus();
        await userEvent.keyboard("{Enter}");
        expect(onClick).toHaveBeenCalledTimes(2);
        await userEvent.click(screen.getByRole("button", { name: "Zoom" }));
        expect(onClick).toHaveBeenCalledTimes(2);
        await expectNoAxeViolations();
    });

    it("takes a DataColor stripe, the outline selected style, and stays a plain surface without onClick", () => {
        const { container } = renderUi(
            <SurfaceCard statusStripe={{ status: "critical" }} selected selectedStyle="outline" clickable>
                <span>Body</span>
            </SurfaceCard>
        );
        const card = container.querySelector<HTMLElement>(".vsui-surface-card");
        expect(card?.className).toContain("vsui-stripe-theme");
        expect(card?.style.getPropertyValue("--vsui-card-stripe")).toBe("#d03b3b");
        expect(card?.dataset.selectedStyle).toBe("outline");
        expect(card?.className).toContain("vsui-clickable");
        expect(screen.queryByRole("button")).toBeNull();
    });

    it("a clickable selected card without ariaLabel says 'selected' through hidden text", () => {
        renderUi(
            <SurfaceCard selected onClick={vi.fn()}>
                <span>Lot 9</span>
            </SurfaceCard>
        );
        expect(screen.getByRole("button", { name: "Lot 9 , selected" })).toBeTruthy();
    });
});

describe("StatGrid columns (0.16.0)", () => {
    it("sets a fixed column template, and keeps auto-fill without columns", () => {
        const { container } = renderUi(
            <>
                <StatGrid columns={3}>
                    <span>a</span>
                </StatGrid>
                <StatGrid>
                    <span>b</span>
                </StatGrid>
            </>
        );
        const [fixed, auto] = Array.from(container.querySelectorAll<HTMLElement>(".vsui-stat-grid"));
        expect(getComputedStyle(fixed).gridTemplateColumns).toBe("repeat(3, minmax(0, 1fr))");
        expect(getComputedStyle(auto).gridTemplateColumns).toContain("auto-fill");
    });
});

describe("Pager (0.16.0)", () => {
    it("is one Tab stop; arrows, Home and End change the page; the current label can be a button (axe clean)", async () => {
        const onChange = vi.fn();
        const onCurrentClick = vi.fn();
        function Demo(): React.ReactElement {
            const [page, setPage] = React.useState(0);
            return (
                <Pager
                    count={3}
                    active={page}
                    onChange={i => {
                        onChange(i);
                        setPage(i);
                    }}
                    label="Chart pages"
                    labels={["Deviation", "Thickness", "Coverage"]}
                    showCurrent
                    onCurrentClick={onCurrentClick}
                />
            );
        }
        renderUi(<Demo />);
        const group = screen.getByRole("group", { name: "Chart pages" });
        const dots = Array.from(group.querySelectorAll<HTMLElement>(".vsui-pager-dot"));
        expect(dots.map(d => d.tabIndex)).toEqual([0, -1, -1]);
        expect(dots[0].getAttribute("aria-current")).toBe("page");
        dots[0].focus();
        await userEvent.keyboard("{ArrowRight}");
        expect(onChange).toHaveBeenLastCalledWith(1);
        expect(document.activeElement?.getAttribute("aria-label")).toBe("Thickness");
        await userEvent.keyboard("{End}");
        expect(onChange).toHaveBeenLastCalledWith(2);
        await userEvent.click(dots[0]);
        expect(onChange).toHaveBeenLastCalledWith(0);
        const current = document.querySelector<HTMLElement>(".vsui-pager-current");
        expect(current?.textContent).toBe("Deviation");
        expect(current?.closest("[aria-live='polite']")).toBeTruthy();
        await userEvent.click(current as HTMLElement);
        expect(onCurrentClick).toHaveBeenCalled();
        await expectNoAxeViolations();
    });

    it("names pages by number without labels and shows 'n of count'", () => {
        renderUi(<Pager count={4} active={1} onChange={vi.fn()} label="Pages" showCurrent />);
        expect(screen.getByRole("button", { name: "Page 2 of 4" }).getAttribute("aria-current")).toBe("page");
        expect(screen.getByText("2 of 4").closest("[aria-live='polite']")).toBeTruthy();
    });
});

describe("HighlightText (0.16.0)", () => {
    it("marks every word of an array query, longest first, and a subtle tone", () => {
        const { container } = renderUi(<HighlightText text="Base course north base" query={["base", "base course", " "]} tone="subtle" />);
        const marks = Array.from(container.querySelectorAll("mark"));
        expect(marks.map(m => m.textContent)).toEqual(["Base course", "base"]);
        expect(marks[0].className).toBe("vsui-mark vsui-mark-subtle");
    });

    it("keeps the string query and brand tone", () => {
        const { container } = renderUi(<HighlightText text="Lot 0002" query="0002" />);
        expect(container.querySelector("mark")?.className).toBe("vsui-mark");
    });
});

describe("StatusBadge onClick / value (0.16.0)", () => {
    it("is a named button when clickable and a two-part pill with value (axe clean)", async () => {
        const onClick = vi.fn();
        const { container } = renderUi(
            <>
                <StatusBadge label="Fail" value="12" tone="error" onClick={onClick} ariaLabel="Fail 12, show failed lots" />
                <StatusBadge label="IRI" value="2.4" />
            </>
        );
        const btn = screen.getByRole("button", { name: "Fail 12, show failed lots" });
        expect(btn.className).toContain("vsui-clickable");
        await userEvent.click(btn);
        expect(onClick).toHaveBeenCalled();
        const pill = container.querySelectorAll<HTMLElement>(".vsui-status-badge")[1];
        expect(pill.querySelector(".vsui-badge-value")?.textContent).toBe("2.4");
        expect(pill.textContent).toBe("IRI 2.4");
        expect(pill.tagName).toBe("SPAN");
        await expectNoAxeViolations();
    });
});

describe("Icon tone / color (0.16.0)", () => {
    it("wraps the icon in a tone or DataColor class; without them it stays currentColor", () => {
        const { container } = renderUi(
            <>
                <Icon name="check" tone="success" title="Pass" />
                <Icon name="close" color={{ status: "critical" }} />
                <Icon name="check" />
            </>
        );
        const coloured = container.querySelectorAll<HTMLElement>(".vsui-icon-colored");
        expect(coloured).toHaveLength(2);
        expect(coloured[0].className).toContain("vsui-icon-tone-success");
        expect(screen.getByRole("img", { name: "Pass" })).toBeTruthy();
        expect(coloured[1].style.getPropertyValue("--vsui-icon-color")).toBe("#d03b3b");
    });
});

describe("ListRow xs and Section icon (0.16.0)", () => {
    it("ListRow size xs is a 28px row", () => {
        const { container } = renderUi(<ListRow title="Layer AC" size="xs" icon="layers" onClick={vi.fn()} />);
        const body = container.querySelector<HTMLElement>("[data-size='xs']");
        expect(body).toBeTruthy();
        expect(getComputedStyle(body as HTMLElement).minHeight).toContain("28px");
    });

    it("Section shows an icon before the title", () => {
        const { container } = renderUi(
            <Section title="Layers" icon="layers">
                <span>Body</span>
            </Section>
        );
        expect(container.querySelector(".vsui-section-header .vsui-section-icon svg")).toBeTruthy();
    });
});

describe("DockPanel (0.16.0)", () => {
    it("is a named region with header slot, minimise and close; minimised hides the body but keeps it (axe clean)", async () => {
        const onClose = vi.fn();
        const onMin = vi.fn();
        const { rerender } = renderUi(
            <DockPanel label="Charts" header={<span>Lot 12</span>} height={320} onClose={onClose} onMinimisedChange={onMin}>
                <span>Chart body</span>
            </DockPanel>
        );
        const region = screen.getByRole("region", { name: "Charts" });
        expect(getComputedStyle(region).position).toBe("fixed");
        expect(getComputedStyle(region).height).toBe("320px");
        const toggle = screen.getByRole("button", { name: "Minimise" });
        expect(toggle.getAttribute("aria-expanded")).toBe("true");
        expect(document.getElementById(toggle.getAttribute("aria-controls") ?? "")?.textContent).toBe("Chart body");
        await userEvent.click(toggle);
        expect(onMin).toHaveBeenCalledWith(true);
        await userEvent.click(screen.getByRole("button", { name: "Close" }));
        expect(onClose).toHaveBeenCalled();
        await expectNoAxeViolations();
        rerender(
            <DockPanel label="Charts" header={<span>Lot 12</span>} height={320} minimised onMinimisedChange={onMin}>
                <span>Chart body</span>
            </DockPanel>
        );
        expect(screen.getByText("Chart body").closest(".vsui-dock-body")?.hasAttribute("hidden")).toBe(true);
        // One stable name; the state is aria-expanded.
        expect(screen.getByRole("button", { name: "Minimise" }).getAttribute("aria-expanded")).toBe("false");
    });
});
