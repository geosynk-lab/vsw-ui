import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// jsdom has no layout APIs; vsw-ui only needs them to exist.
if (!window.matchMedia) {
    window.matchMedia = (query: string): MediaQueryList =>
        ({
            matches: false,
            media: query,
            onchange: null,
            addEventListener: (): void => undefined,
            removeEventListener: (): void => undefined,
            addListener: (): void => undefined,
            removeListener: (): void => undefined,
            dispatchEvent: () => false,
        }) as MediaQueryList;
}
if (!("ResizeObserver" in window)) {
    class ResizeObserverStub {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
    }
    (window as unknown as { ResizeObserver: unknown }).ResizeObserver = ResizeObserverStub;
}
Element.prototype.scrollIntoView ??= function scrollIntoView(): void {};
// axe probes canvas for icon-font checks; jsdom has none, so answer "no context" instead of logging an error.
HTMLCanvasElement.prototype.getContext = ((): null => null) as unknown as HTMLCanvasElement["getContext"];

afterEach(() => cleanup());
