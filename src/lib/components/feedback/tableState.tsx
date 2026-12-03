import type * as React from "react";

import { EmptyState, ErrorState, LoadingState } from "./StateViews";
import type { EmptyStateProps, ErrorStateProps } from "./StateViews";

/** The loading, error and empty props every vsw-ui table takes (DataTable, DataGrid, AdvancedTable). */
export interface TableStateProps {
    /** Rows are loading. With no rows yet: a loading view. With rows: a bar above them, and the rows stay. */
    loading?: boolean;
    /** The rows could not load: shown in place of the rows (`onRetry` adds a Retry button). */
    error?: ErrorStateProps;
    /** What to show when there are no rows (icon, title, description, action). */
    empty?: EmptyStateProps;
    /** Shorthand for `empty={{ title }}`. */
    emptyTitle?: string;
}

interface Args extends TableStateProps {
    hasRows: boolean;
    /** Rows exist but a search or filter hides them all. */
    filtered?: boolean;
    loadingLabel?: string;
}

/** The view that replaces a table's rows, or null when the rows should be drawn. Error wins, then loading, then empty. */
export function tableStateView({ loading, error, empty, emptyTitle = "No rows", hasRows, filtered, loadingLabel = "Loading rows…" }: Args): React.ReactElement | null {
    if (error) return <ErrorState {...error} />;
    if (hasRows) return null;
    if (loading) return <LoadingState variant="skeleton" label={loadingLabel} />;
    if (filtered) return <EmptyState icon="search" title="No rows match" description="Change the search or clear the filters." />;
    return <EmptyState {...(empty ?? { title: emptyTitle })} />;
}
