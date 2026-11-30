import { COLOR, MOTION, panelContainer } from "../../tokens";

const EDGE_SHADOW_COLOR = `color-mix(in srgb, ${COLOR.text.primary} 12%, transparent)`;
const EDGE_SHADOW_TOP = `0 3px 6px -2px ${EDGE_SHADOW_COLOR}`;
const EDGE_SHADOW_BOTTOM = `0 -3px 6px -2px ${EDGE_SHADOW_COLOR}`;

/**
 * Panel shell, scroll-body, toolbar and footer chrome shared by SidebarPanel, DetailPanel,
 * DrawerPanel and standalone `<ButtonBar inset>`.
 */
export const panelChromeClassRules = {
    // Opt-in (`responsive`): a size container cannot take its width from its content.
    ".vsui-sidebar-panel[data-responsive='true'], .vsui-detail-panel[data-responsive='true']": panelContainer,
    ".vsui-sidebar-panel, .vsui-detail-panel": {
        display: "flex",
        flexDirection: "column",
        minHeight: 0,
        overflow: "hidden",
        backgroundColor: COLOR.surface.primary,
        color: COLOR.text.primary,
    },
    ".vsui-panel-toolbar": {
        flexShrink: 0,
        position: "relative",
        zIndex: 1,
        backgroundColor: COLOR.surface.primary,
        borderBottom: `1px solid ${COLOR.border.secondary}`,
        transition: `box-shadow ${MOTION.fast} ${MOTION.ease}, border-color ${MOTION.fast} ${MOTION.ease}`,
        "& .vsui-toolbar.vsui-toolbar-divided": {
            borderBottom: 0,
        },
    },
    ".vsui-panel-body": {
        flex: "1 1 auto",
        minHeight: 0,
        overflowY: "auto",
        overflowX: "hidden",
        position: "relative",
        scrollbarGutter: "stable",
    },
    ".vsui-panel-footer": {
        flexShrink: 0,
        position: "relative",
        zIndex: 1,
        backgroundColor: COLOR.surface.primary,
        borderTop: `1px solid ${COLOR.border.primary}`,
        transition: `box-shadow ${MOTION.fast} ${MOTION.ease}`,
    },
    ".vsui-sidebar-panel[data-scrolled-top='true'] > .vsui-panel-toolbar": {
        borderBottomColor: COLOR.border.primary,
        boxShadow: EDGE_SHADOW_TOP,
    },
    ".vsui-sidebar-panel[data-scrolled-top='true']:not(:has(> .vsui-panel-toolbar)) > .vsui-panel-header, .vsui-detail-panel[data-scrolled-top='true'] > .vsui-panel-header": {
        position: "relative",
        zIndex: 1,
        backgroundColor: COLOR.surface.primary,
        boxShadow: EDGE_SHADOW_TOP,
    },
    ".vsui-sidebar-panel[data-scrolled-bottom='true'] > .vsui-panel-footer, .vsui-detail-panel[data-scrolled-bottom='true'] > .vsui-panel-footer": {
        boxShadow: EDGE_SHADOW_BOTTOM,
    },
} as const;
