import type { LibraryRegistry } from "@vertigis/web/config";

import { initPortalAuth } from "./auth";
import UiShowcase, { UiShowcaseModel } from "./showcase";

// Automatically initialize ArcGIS Enterprise Portal OAuth if configured via `npm run auth:portal`
// Guarded for development only: guest extension libraries must never register OAuth callbacks in production
if (process.env.NODE_ENV !== "production") {
    initPortalAuth();
}

const LAYOUT_NAMESPACE = "custom.beb8aeed";

export default function (registry: LibraryRegistry): void {
    registry.registerComponent({
        category: "map",
        iconId: "widgets",
        name: "ui-showcase",
        namespace: LAYOUT_NAMESPACE,
        getComponentType: () => UiShowcase,
        itemType: "ui-showcase-model",
        title: "vsw-ui showcase",
    });
    registry.registerModel({
        getModel: config => new UiShowcaseModel(config),
        itemType: "ui-showcase-model",
    });
}
