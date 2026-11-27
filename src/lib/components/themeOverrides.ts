import { buttonThemeOverrides } from "./Button/Button.theme";
import { iconButtonThemeOverrides } from "./IconButton/IconButton.theme";
import { toggleGroupThemeOverrides } from "./ToggleGroup/ToggleGroup.theme";
import { inputThemeOverrides } from "./inputs/inputs.theme";

/** Every component's theme rules, merged into createVsuiTheme. Add each new component's rules here. */
export const componentThemeOverrides = {
    ...buttonThemeOverrides,
    ...iconButtonThemeOverrides,
    ...toggleGroupThemeOverrides,
    ...inputThemeOverrides,
};
