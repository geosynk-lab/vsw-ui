import { Stack } from "@mui/material";
import type * as React from "react";

import { IconButton, PanelBanner, PanelHeader, SPACE } from "../../lib";
import { ShowcaseGroup, ShowcaseNote, ShowcaseSection } from "../parts/ShowcaseSection";

const LOGO = { src: "/favicon.svg" };

export function HeadersSection(): React.ReactElement {
    const back = (): void => undefined;
    return (
        <ShowcaseSection id="headers" title="Headers" description="PanelBanner is the brand header at the top of a widget or form. PanelHeader is the plain header inside a panel.">
            <ShowcaseGroup title="PanelBanner · variants">
                <Stack spacing={SPACE.sm} className="vsui-banner-stack">
                    <PanelBanner title="Lot Mapping" icon="map" />
                    <PanelBanner title="Lot Mapping" icon={LOGO} />
                    <PanelBanner title="Lot Mapping" />
                    <PanelBanner title="Lot Mapping" subtitle="Package P-04 · 42 lots" icon="map" />
                    <PanelBanner overline="ETSA-WEMP-20261201-00001" title="Western Main Pipeline" icon="map" />
                    <PanelBanner overline="ETSA-WEMP-20261201-00001" title="Western Main Pipeline" subtitle="12 annotations" onBack={back} icon="layers" actions={<IconButton icon="settings" label="Settings" />} />
                    <PanelBanner title="LOT-104" onBack={back} backLabel="Back to lots" icon="map" />
                    <PanelBanner title="LOT-104" subtitle="Wearing course — ramp A" onBack={back} icon="layers" />
                    <PanelBanner title="Pavement conformance" icon="layers" actions={<><IconButton icon="refresh" label="Refresh" /><IconButton icon="settings" label="Settings" /></>} />
                    <PanelBanner title="A long title that does not fit in the banner gets an ellipsis at the end" subtitle="So does a long subtitle that runs past the edge" icon="map" onBack={back} />
                </Stack>
                <ShowcaseNote>Icon on the left; with a back button the icon moves to the right end. Icon = a registry name or an image ({"{ src }"}). An overline (record ID) sits above the title. 48px; 56px with a subtitle or overline; 68px with both.</ShowcaseNote>
            </ShowcaseGroup>
            <ShowcaseGroup title="PanelHeader · variants">
                <Stack className="vsui-panel-frame vsui-panel-frame-short">
                    <PanelHeader title="Lots" />
                    <PanelHeader title="Lots" subtitle="42 lots" />
                    <PanelHeader title="Lots" subtitle="42 lots" icon="layers" />
                    <PanelHeader title="Lots" subtitle="42 lots" icon="layers" iconEnd />
                    <PanelHeader title="LOT-104" subtitle="Wearing course" onBack={back} />
                    <PanelHeader title="LOT-104" onBack={back} icon="map" iconEnd actions={<IconButton icon="more" label="More actions" />} />
                    <PanelHeader title="Lots" subtitle="42 lots" actions={<><IconButton icon="refresh" label="Refresh" /><IconButton icon="close" label="Close" /></>} />
                </Stack>
            </ShowcaseGroup>
        </ShowcaseSection>
    );
}
