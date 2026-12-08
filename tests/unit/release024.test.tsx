import { describe, expect, it } from "vitest";

import { ListRow, Thumbnail } from "../../src/lib";
import { renderUi } from "./render";

const SRC = "data:image/gif;base64,R0lGODlhAQABAAAAACw=";

describe("Thumbnail size xs", () => {
    it("renders a bare 20px image with no outlined frame", () => {
        const { container } = renderUi(<Thumbnail src={SRC} alt="Arrow symbol" size="xs" fit="contain" />);
        const img = container.querySelector(".vsui-thumbnail-xs img") as HTMLImageElement;
        const box = container.querySelector(".vsui-thumbnail-xs") as HTMLElement;
        expect(box.style.width).toBe("20px");
        expect(box.style.height).toBe("20px");
        expect(img.style.width).toBe("100%");
        expect(img.style.objectFit).toBe("contain");
        expect(container.querySelector(".MuiPaper-outlined")).toBeNull();
        expect(container.querySelector(".vsui-thumbnail-xs")?.className).not.toContain("outlined");
    });

    it("passes alt through and keeps an empty alt decorative", () => {
        const { container, rerender } = renderUi(<Thumbnail src={SRC} alt="Arrow symbol" size="xs" />);
        expect(container.querySelector("img")?.getAttribute("alt")).toBe("Arrow symbol");
        rerender(<Thumbnail src={SRC} alt="" size="xs" />);
        expect(container.querySelector("img")?.getAttribute("alt")).toBe("");
    });

    it("sits in a ListRow leading slot and leaves sm with its frame", () => {
        const { container } = renderUi(
            <>
                <ListRow title="Revision cloud" size="sm" leading={<Thumbnail src={SRC} alt="" size="xs" />} />
                <Thumbnail src={SRC} alt="Plan" size="sm" />
            </>
        );
        expect(container.querySelectorAll(".vsui-thumbnail-xs")).toHaveLength(1);
        expect(container.querySelectorAll(".MuiPaper-outlined.vsui-thumbnail")).toHaveLength(1);
    });
});
