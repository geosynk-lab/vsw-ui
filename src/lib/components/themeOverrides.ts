import { iconClassRules } from "../icons/icon.theme";
import { scrollbarClassRules } from "../theme/scrollbarRules";
import { reducedMotionRules } from "../tokens";
import { buttonThemeOverrides } from "./Button/Button.theme";
import { iconButtonClassRules, iconButtonThemeOverrides } from "./IconButton/IconButton.theme";
import { toggleGroupThemeOverrides } from "./ToggleGroup/ToggleGroup.theme";
import { toolGroupButtonClassRules } from "./ToolGroupButton/ToolGroupButton.theme";
import { toolRailClassRules } from "./ToolRail/ToolRail.theme";
import { blockClassRules } from "./blocks/blocks.theme";
import { cardClassRules } from "./cards/cards.theme";
import { chainageClassRules } from "./chainage/chainage.theme";
import { feedbackThemeOverrides, stateViewRules } from "./feedback/feedback.theme";
import { headerClassRules } from "./headers/headers.theme";
import { dateClassRules } from "./inputs/date.theme";
import { inputFieldClassRules, inputThemeOverrides } from "./inputs/inputs.theme";
import { searchClassRules } from "./inputs/inputsControls.theme";
import { listBoxClassRules } from "./inputs/listbox/listbox.theme";
import { strokeClassRules } from "./stroke/stroke.theme";
import { dataTableClassRules } from "./structure/dataTable.theme";
import { dropIndicatorClassRules } from "./structure/dropIndicator.theme";
import { legendClassRules } from "./structure/legend.theme";
import { pagerClassRules } from "./structure/pager.theme";
import { panelChromeClassRules } from "./structure/panelChrome.theme";
import { sectionClassRules } from "./structure/section.theme";
import { structureClassRules, structureThemeOverrides } from "./structure/structure.theme";
import { statusBadgeRules, tagThemeOverrides } from "./tags/tags.theme";
import { templateClassRules } from "../templates/templates.theme";
import { treeClassRules } from "./tree/tree.theme";

/** Class rules for vsw-ui pieces that are not MUI components (injected once by VsuiThemeProvider). */
export const globalClassRules = {
    ...scrollbarClassRules,
    ...iconClassRules,
    ...iconButtonClassRules,
    ...toolGroupButtonClassRules,
    ...toolRailClassRules,
    ...statusBadgeRules,
    ...stateViewRules,
    ...structureClassRules,
    ...dataTableClassRules,
    ...legendClassRules,
    ...pagerClassRules,
    ...sectionClassRules,
    ...dropIndicatorClassRules,
    ...panelChromeClassRules,
    ...templateClassRules,
    ...headerClassRules,
    ...cardClassRules,
    ...treeClassRules,
    ...blockClassRules,
    ...strokeClassRules,
    ...chainageClassRules,
    ...inputFieldClassRules,
    ...searchClassRules,
    ...listBoxClassRules,
    ...dateClassRules,
    // Custom (ReactElement) icons fill the size box Icon gives them, whatever width/height the SVG carries.
    ".vsui-custom-icon": { display: "inline-flex", flex: "none", alignItems: "center", justifyContent: "center" },
    ".vsui-custom-icon > svg": { width: "100%", height: "100%" },
    // Read by screen readers, not drawn (BarHistogram's bin summary, SurfaceCard's selected cue).
    ".vsui-visually-hidden": {
        position: "absolute",
        width: 1,
        height: 1,
        padding: 0,
        margin: -1,
        overflow: "hidden",
        clip: "rect(0 0 0 0)",
        whiteSpace: "nowrap",
        border: 0,
    },
    ...reducedMotionRules,
};

/** Every component's theme rules, merged into createVsuiTheme. Add each new component's rules here. */
export const componentThemeOverrides = {
    ...buttonThemeOverrides,
    ...iconButtonThemeOverrides,
    ...toggleGroupThemeOverrides,
    ...inputThemeOverrides,
    ...tagThemeOverrides,
    ...feedbackThemeOverrides,
    ...structureThemeOverrides,
};
