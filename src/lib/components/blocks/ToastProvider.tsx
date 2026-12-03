import * as React from "react";

import { Toast } from "../feedback/Toast";
import type { ToastPosition, ToastProps } from "../feedback/Toast";

export type ToastOptions = Pick<ToastProps, "message" | "title" | "tone" | "action" | "autoHideDuration" | "position">;

export interface ToastApi {
    /** Queues a toast; it shows when the ones before it have closed. Returns its id. */
    show: (toast: ToastOptions) => number;
    /** Closes the toast with this id (or the one showing) and drops it from the queue. */
    dismiss: (id?: number) => void;
}

const ToastContext = React.createContext<ToastApi | null>(null);

/**
 * One toast at a time, the rest queued, for the whole widget. Put it once inside VsuiThemeProvider and call
 * useToast() anywhere below: no toast state or timers in app code. `position` sets where toasts appear
 * (default `"bottom-right"`); a toast's own `position` overrides it.
 */
export function ToastProvider({ children, position = "bottom-right" }: { children: React.ReactNode; position?: ToastPosition }): React.ReactElement {
    const [queue, setQueue] = React.useState<(ToastOptions & { id: number })[]>([]);
    // idle → open → closing (exit animation) → idle with the next toast.
    const [phase, setPhase] = React.useState<"idle" | "open" | "closing">("idle");
    const nextId = React.useRef(1);
    const current = queue[0];
    const queueRef = React.useRef(queue);
    queueRef.current = queue;

    // A toast is waiting and none is showing or closing: show it.
    React.useEffect(() => {
        if (current && phase === "idle") setPhase("open");
    }, [current, phase]);
    const close = React.useCallback(() => setPhase(p => (p === "open" ? "closing" : p)), []);

    const api = React.useMemo<ToastApi>(
        () => ({
            show: toast => {
                const id = nextId.current++;
                setQueue(q => [...q, { ...toast, id }]);
                return id;
            },
            dismiss: id => {
                // The one showing closes with its animation (onExited drops it); a queued one just leaves the queue.
                if (id === undefined || queueRef.current[0]?.id === id) close();
                else setQueue(q => q.filter(t => t.id !== id));
            },
        }),
        [close]
    );

    return (
        <ToastContext.Provider value={api}>
            {children}
            {current && (
                <Toast
                    key={current.id}
                    open={phase === "open"}
                    onClose={close}
                    // The close animation has finished: drop it; the effect above then opens the next one.
                    onExited={() => {
                        setQueue(q => q.slice(1));
                        setPhase("idle");
                    }}
                    message={current.message}
                    title={current.title}
                    tone={current.tone}
                    action={current.action}
                    autoHideDuration={current.autoHideDuration}
                    position={current.position ?? position}
                />
            )}
        </ToastContext.Provider>
    );
}

/** show / dismiss toasts from anywhere under ToastProvider. Without a provider it logs a warning and shows nothing. */
export function useToast(): ToastApi {
    const api = React.useContext(ToastContext);
    if (api) return api;
    return NO_PROVIDER;
}

const NO_PROVIDER: ToastApi = {
    show: () => {
        console.warn("useToast: no <ToastProvider> above this component; the toast is not shown.");
        return 0;
    },
    dismiss: () => undefined,
};
