/**
 * Panel-width breakpoints. A widget lives in a host panel whose width has nothing to do with the viewport, so
 * layout reacts to the panel (CSS container queries on SidebarPanel / DetailPanel), never to the screen.
 */
export const CONTAINER = {
    /** container-name set on the panel templates' root. */
    name: "vsui-panel",
    /** Narrower than a usual side panel (phone, split view): inline labels go above their control. */
    narrow: "@container vsui-panel (max-width: 320px)",
    /** Room for two columns of fields or cards. */
    wide: "@container vsui-panel (min-width: 560px)",
} as const;

/** Spread on a root element so the CONTAINER queries inside it measure that element. */
export const panelContainer = { containerType: "inline-size", containerName: CONTAINER.name } as const;
