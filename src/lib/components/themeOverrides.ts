import { buttonThemeOverrides } from "./Button/Button.theme";
import { iconButtonThemeOverrides } from "./IconButton/IconButton.theme";
import { toggleGroupThemeOverrides } from "./ToggleGroup/ToggleGroup.theme";
import { feedbackThemeOverrides, stateViewRules } from "./feedback/feedback.theme";
import { inputThemeOverrides } from "./inputs/inputs.theme";
import { structureClassRules, structureThemeOverrides } from "./structure/structure.theme";
import { statusBadgeRules, tagThemeOverrides } from "./tags/tags.theme";

/** Class rules for vsw-ui pieces that are not MUI components (injected once by VsuiThemeProvider). */
export const globalClassRules = {
    ...statusBadgeRules,
    ...stateViewRules,
    ...structureClassRules,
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
