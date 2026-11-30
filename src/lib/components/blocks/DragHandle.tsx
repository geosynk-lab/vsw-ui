import { ButtonBase } from "@mui/material";
import * as React from "react";

import { Icon } from "../../icons";

export interface DragHandleProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
    /** Accessible name, e.g. "Reorder LOT-104". */
    label: string;
}

/**
 * The grip to drag a row or card by. Spread your drag library's attributes and listeners on it
 * (`<DragHandle label="Reorder" {...attributes} {...listeners} />`); it is focusable for keyboard sorting.
 */
export const DragHandle = React.forwardRef<HTMLSpanElement, DragHandleProps>(({ label, className, ...rest }, ref) => (
    <ButtonBase ref={ref} component="span" disableRipple aria-label={label} className={["vsui-drag-handle", className].filter(Boolean).join(" ")} {...rest}>
        <Icon name="dragHandle" size="sm" />
    </ButtonBase>
));
DragHandle.displayName = "DragHandle";
