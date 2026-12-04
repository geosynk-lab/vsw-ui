/** A column's alignment as the flex `justifyContent` of its header content (label, sort arrow). */
export function justifyFor(align: "left" | "center" | "right" | undefined): "flex-start" | "center" | "flex-end" {
    return align === "right" ? "flex-end" : align === "center" ? "center" : "flex-start";
}
