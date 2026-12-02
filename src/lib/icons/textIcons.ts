import { Bold, Italic, List, ListOrdered, RemoveFormatting, Underline, type LucideIcon } from "lucide-react";

const lucide = (component: LucideIcon): { kind: "lucide"; component: LucideIcon } => ({ kind: "lucide", component });

/** Text formatting icons for the rich-text toolbar. All lucide, drawn with the shared stroke. */
export const TEXT_ICONS = {
    bold: lucide(Bold),
    italic: lucide(Italic),
    underline: lucide(Underline),
    bulletList: lucide(List),
    numberedList: lucide(ListOrdered),
    clearFormatting: lucide(RemoveFormatting),
} as const;
