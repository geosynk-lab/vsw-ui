import { act, fireEvent, screen } from "@testing-library/react";
import * as React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { IconButton, StatCard, StatGrid, ToggleGroup } from "../../src/lib";
import { renderUi } from "./render";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

/** MUI keeps a closing tooltip mounted until its exit transition ends (jsdom has none): closed means gone or opacity 0. */
const tooltipOpen = (): boolean => {
    const t = screen.queryByRole("tooltip")?.firstElementChild as HTMLElement | null | undefined;
    return Boolean(t) && t?.style.opacity !== "0";
};

const settle = (): void => {
    act(() => {
        vi.advanceTimersByTime(1000);
    });
};

function Move(): React.ReactElement {
    const [disabled, setDisabled] = React.useState(false);
    return <IconButton icon="close" label="Move up" disabled={disabled} onClick={() => setDisabled(true)} />;
}

describe("IconButton tooltip anchor", () => {
    it("closes the tooltip when the button disables itself on click", () => {
        renderUi(<Move />);
        const anchor = screen.getByRole("button", { name: "Move up" }).parentElement as HTMLElement;
        expect(anchor.className).toContain("vsui-tooltip-anchor");
        fireEvent.mouseOver(anchor);
        settle();
        expect(tooltipOpen()).toBe(true);
        fireEvent.click(screen.getByRole("button", { name: "Move up" }));
        // Same wrapper element before and after: it is not remounted.
        expect((screen.getByRole("button", { name: "Move up" }) as HTMLButtonElement).disabled).toBe(true);
        expect(screen.getByRole("button", { name: "Move up" }).parentElement).toBe(anchor);
        fireEvent.mouseLeave(anchor);
        settle();
        expect(tooltipOpen()).toBe(false);
    });

    it("keeps the name on the button, not on the wrapper", () => {
        renderUi(<IconButton icon="close" label="Close" />);
        const anchor = screen.getByRole("button", { name: "Close" }).parentElement as HTMLElement;
        expect(anchor.getAttribute("aria-label")).toBeNull();
    });
});

function Toggle(): React.ReactElement {
    const [value, setValue] = React.useState("a");
    const [bDisabled, setBDisabled] = React.useState(false);
    return (
        <>
            <ToggleGroup
                label="Mode"
                value={value}
                onChange={v => {
                    setValue(v);
                    if (v === "b") setBDisabled(true);
                }}
                options={[
                    { value: "a", tooltip: "Option A" },
                    { value: "b", tooltip: "Option B", disabled: bDisabled },
                ]}
            />
        </>
    );
}

describe("ToggleGroup tooltip", () => {
    it("closes an option's tooltip when the option becomes disabled", () => {
        renderUi(<Toggle />);
        const b = screen.getByRole("button", { name: "Option B" });
        fireEvent.mouseOver(b);
        settle();
        expect(tooltipOpen()).toBe(true);
        fireEvent.click(b);
        settle();
        expect(tooltipOpen()).toBe(false);
    });
});

describe("StatCard wrap", () => {
    it("is off by default and set per card or by the grid", () => {
        const { container } = renderUi(
            <>
                <StatCard label="One" value="1" detail="d" />
                <StatCard label="Two" value="2" detail="d" wrap="label" />
                <StatGrid wrap>
                    <StatCard label="Three" value="3" detail="d" />
                    <StatCard label="Four" value="4" detail="d" wrap={false} />
                </StatGrid>
            </>
        );
        const cards = Array.from(container.querySelectorAll(".vsui-stat-card"));
        expect(cards.map(c => [c.classList.contains("vsui-stat-wrap-label"), c.classList.contains("vsui-stat-wrap-detail")])).toEqual([
            [false, false],
            [true, false],
            [true, true],
            [false, false],
        ]);
    });
});
