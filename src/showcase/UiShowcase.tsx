import { Box, Stack, Typography } from "@mui/material";
import type { LayoutElementProperties } from "@vertigis/web/components";
import { LayoutElement } from "@vertigis/web/components";
import * as React from "react";

import { SPACE, ToggleGroup, VsuiThemeProvider } from "../lib";
import type { Density, TextScale } from "../lib";
import type { UiShowcaseModel } from "./UiShowcaseModel";
import { ShowcaseErrorBoundary } from "./parts/ShowcaseErrorBoundary";
import { AdvancedTableSection } from "./sections/AdvancedTableSection";
import { BlocksSection } from "./sections/BlocksSection";
import { ButtonsSection } from "./sections/ButtonsSection";
import { CardsTreeSection } from "./sections/CardsTreeSection";
import { ChainageSection } from "./sections/ChainageSection";
import { ChartsSection, ColorSection } from "./sections/ChartsColorSections";
import { DataSection } from "./sections/DataSection";
import { FoundationsSection } from "./sections/FoundationsSection";
import { HeadersSection } from "./sections/HeadersSection";
import { IconsSection } from "./sections/IconsSection";
import { InputsSection } from "./sections/InputsSection";
import { LayoutSection } from "./sections/LayoutSection";
import { RichTextSection } from "./sections/RichTextSection";
import { StructureSection } from "./sections/StructureSection";
import { FeedbackSection, TagsSection } from "./sections/TagsFeedbackSections";
import { TemplatesSection } from "./sections/TemplatesSection";
import "./UiShowcase.css";

export type UiShowcaseProps = LayoutElementProperties<UiShowcaseModel>;

const NAV_SECTIONS = [
    { id: "templates", label: "Templates" },
    { id: "headers", label: "Headers" },
    { id: "buttons", label: "Buttons" },
    { id: "inputs", label: "Inputs" },
    { id: "tags", label: "Tags" },
    { id: "feedback", label: "Feedback" },
    { id: "structure", label: "Structure" },
    { id: "layout", label: "Layout" },
    { id: "cards", label: "Cards & trees" },
    { id: "blocks", label: "Blocks" },
    { id: "data-grid", label: "DataGrid" },
    { id: "advanced-table", label: "AdvancedTable" },
    { id: "chainage", label: "Chainage" },
    { id: "charts", label: "Charts" },
    { id: "color", label: "Colour" },
    { id: "rich-text", label: "Rich text" },
    { id: "foundations", label: "Foundations" },
    { id: "icons", label: "Icons" },
] as const;

/** Renders every vsw-ui token and component. Imports only from src/lib, so it shows what apps get. */
export default function UiShowcase(props: UiShowcaseProps): React.ReactElement {
    const [mode, setMode] = React.useState<"light" | "dark">("light");
    const [density, setDensity] = React.useState<Density>("auto");
    const [textScale, setTextScale] = React.useState<TextScale>("default");
    const [activeSection, setActiveSection] = React.useState<string>(NAV_SECTIONS[0].id);

    React.useEffect(() => {
        const host = document.querySelector<HTMLElement>(".vsw-app") ?? document.body;
        host.setAttribute("data-vsui-theme", mode);
        return () => {
            host.removeAttribute("data-vsui-theme");
        };
    }, [mode]);

    const jumpTo = (id: string) => {
        setActiveSection(id);
        const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    };

    return (
        <LayoutElement {...props}>
            <VsuiThemeProvider mode={mode} density={density} textScale={textScale}>
                <ShowcaseErrorBoundary>
                    <Box className="vsui-showcase" data-vsui-theme={mode}>
                        <Stack component="header" spacing={SPACE.xs} className="vsui-showcase-topbar">
                            <Stack
                                direction="row"
                                alignItems="center"
                                justifyContent="space-between"
                                spacing={SPACE.sm}
                                useFlexGap
                                flexWrap="wrap"
                            >
                                <Stack direction="row" alignItems="baseline" spacing={SPACE.sm} minWidth={0}>
                                    <Typography variant="h6" component="h1">
                                        vsw-ui
                                    </Typography>
                                    <Typography variant="caption" className="vsui-muted">
                                        Component showcase
                                    </Typography>
                                </Stack>
                                <Stack direction="row" spacing={SPACE.sm} useFlexGap flexWrap="wrap">
                                    <ToggleGroup
                                        label="Density"
                                        size="sm"
                                        value={density}
                                        onChange={setDensity}
                                        options={[
                                            { value: "auto", label: "Auto" },
                                            { value: "compact", label: "Compact" },
                                            { value: "touch", label: "Touch" },
                                        ]}
                                    />
                                    <ToggleGroup
                                        label="Text scale"
                                        size="sm"
                                        value={textScale}
                                        onChange={setTextScale}
                                        options={[
                                            { value: "default", label: "Text" },
                                            { value: "compact", label: "Small text" },
                                        ]}
                                    />
                                    <ToggleGroup
                                        label="Theme mode"
                                        size="sm"
                                        value={mode}
                                        onChange={setMode}
                                        options={[
                                            { value: "light", label: "Light" },
                                            { value: "dark", label: "Dark" },
                                        ]}
                                    />
                                </Stack>
                            </Stack>
                            <Box component="nav" aria-label="Showcase sections" className="vsui-showcase-nav">
                                {NAV_SECTIONS.map(section => (
                                    <Typography
                                        key={section.id}
                                        component="a"
                                        variant="caption"
                                        href={`#${section.id}`}
                                        aria-current={activeSection === section.id ? "location" : undefined}
                                        className="vsui-showcase-nav-link"
                                        onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                                            e.preventDefault();
                                            jumpTo(section.id);
                                        }}
                                    >
                                        {section.label}
                                    </Typography>
                                ))}
                            </Box>
                        </Stack>
                        <Stack component="main" spacing={SPACE.xl} className="vsui-showcase-content">
                            <TemplatesSection />
                            <HeadersSection />
                            <ButtonsSection />
                            <InputsSection />
                            <TagsSection />
                            <FeedbackSection />
                            <StructureSection />
                            <LayoutSection />
                            <CardsTreeSection />
                            <BlocksSection />
                            <DataSection />
                            <AdvancedTableSection />
                            <ChainageSection />
                            <ChartsSection />
                            <ColorSection />
                            <RichTextSection />
                            <FoundationsSection />
                            <IconsSection />
                        </Stack>
                    </Box>
                </ShowcaseErrorBoundary>
            </VsuiThemeProvider>
        </LayoutElement>
    );
}
