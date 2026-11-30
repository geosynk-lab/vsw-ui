import { Box, Paper } from "@mui/material";
import * as React from "react";

import { Icon, ListBox, NumberField, PickerSelect } from "../../lib";
import type { IconName, ListBoxOption } from "../../lib";
import { ShowcaseGroup, ShowcaseNote as Note } from "../parts/ShowcaseSection";
import { cssVars } from "../parts/cssVars";

type Symbol = "pin" | "polygon" | "line" | "arrow" | "cloud" | "text" | "image" | "measure";

const sym = ([value, label, icon, group, description]: [Symbol, string, IconName, string, string?]): ListBoxOption<Symbol> => ({
    value,
    label,
    description,
    group,
    leading: <Icon name={icon} size="md" />,
});

const SYMBOLS: ListBoxOption<Symbol>[] = [
    sym(["pin", "Site marker", "pin", "Points", "Pin at a location"]),
    sym(["text", "Label", "text", "Points", "Free text"]),
    sym(["image", "Photo", "image", "Points", "Attach an image"]),
    sym(["line", "Line", "line", "Lines"]),
    sym(["arrow", "Arrow", "arrow", "Lines", "Leader with arrowhead"]),
    sym(["measure", "Dimension", "measure", "Lines"]),
    sym(["polygon", "Area", "polygon", "Areas"]),
    sym(["cloud", "Revision cloud", "cloud", "Areas"]),
];

const swatch = (c: string): React.ReactElement => <span className="vsui-demo-swatch" style={cssVars({ swatch: c })} />;

const TEAMS: ListBoxOption<"site" | "env" | "traffic" | "comms">[] = [
    { value: "site", label: "Site engineering", description: "12 members", leading: swatch("#2a78d6") },
    { value: "env", label: "Environment", description: "5 members", leading: swatch("#1baf7a") },
    { value: "traffic", label: "Traffic", description: "8 members", leading: swatch("#eb6834") },
    { value: "comms", label: "Communications", description: "Read only", leading: swatch("#808080"), disabled: true },
];

export function PickerDemo(): React.ReactElement {
    const [symbol, setSymbol] = React.useState<Symbol | "">("pin");
    const [team, setTeam] = React.useState<"site" | "env" | "traffic" | "comms" | "">("");
    const [tile, setTile] = React.useState<Symbol>("cloud");
    const [limit, setLimit] = React.useState<number | null>(null);
    const [opacity, setOpacity] = React.useState(0.75);

    return (
        <ShowcaseGroup title="PickerSelect · ListBox · NumberField nullable / precision">
            <Box className="vsui-grid vsui-grid-field">
                <PickerSelect label="Team" options={TEAMS} value={team} onChange={setTeam} placeholder="Assign a team" />
                <PickerSelect label="Symbol (grid + search)" options={SYMBOLS} value={symbol} onChange={setSymbol} listLayout="grid" columns={4} searchable panelWidth={320} />
                <NumberField nullable label="Feature limit" value={limit} onChange={setLimit} min={1} max={1000} placeholder="No limit" />
                <NumberField label="Opacity" value={opacity} onChange={setOpacity} min={0} max={1} step={0.05} precision={2} />
            </Box>
            <Box maxWidth={360}>
                <Paper variant="outlined">
                    <Box padding={1}>
                        <ListBox label="Symbols" options={SYMBOLS} value={tile} onChange={setTile} layout="grid" columns={4} maxHeight={240} />
                    </Box>
                </Paper>
            </Box>
            <Note>
                PickerSelect opens options with a picture, a second line, groups and search; with search the box keeps the focus and
                arrow keys move the highlight (combobox). ListBox is the same list always visible: arrow keys, Enter, and typing a
                letter jumps. NumberField nullable lets the box be empty (null); precision rounds and shows fixed decimals.
            </Note>
        </ShowcaseGroup>
    );
}
