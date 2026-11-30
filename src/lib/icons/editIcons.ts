import {
    Ban,
    BringToFront,
    CircleDashed,
    GripVertical,
    Pipette,
    RotateCw,
    Scissors,
    SendToBack,
    SplinePointer,
    SquaresIntersect,
    SquaresSubtract,
    SquaresUnite,
    AlignStartVertical,
    UserRound,
    type LucideIcon,
} from "lucide-react";

const lucide = (component: LucideIcon): { kind: "lucide"; component: LucideIcon } => ({ kind: "lucide", component });

/** Geometry editing, arrangement and people icons (GIS Annotator review). All lucide, drawn with the shared stroke. */
export const EDIT_ICONS = {
    /** "No colour / no fill / no arrowhead" choice. */
    none: lucide(Ban),
    dragHandle: lucide(GripVertical),
    reshape: lucide(SplinePointer),
    split: lucide(Scissors),
    buffer: lucide(CircleDashed),
    union: lucide(SquaresUnite),
    subtract: lucide(SquaresSubtract),
    intersect: lucide(SquaresIntersect),
    bringToFront: lucide(BringToFront),
    sendToBack: lucide(SendToBack),
    align: lucide(AlignStartVertical),
    rotate: lucide(RotateCw),
    eyedropper: lucide(Pipette),
    user: lucide(UserRound),
} as const;
