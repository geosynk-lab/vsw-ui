import { Stack } from "@mui/material";
import type { LayoutElementProperties } from "@vertigis/web/components";
import { LayoutElement } from "@vertigis/web/components";
import type * as React from "react";

import { SPACE, VsuiThemeProvider } from "../lib";
import type { UiShowcaseModel } from "./UiShowcaseModel";
import { ShowcaseErrorBoundary } from "./parts/ShowcaseErrorBoundary";
import { ButtonsSection } from "./sections/ButtonsSection";
import { CardsTreeSection } from "./sections/CardsTreeSection";
import { ChartsSection, ColorSection } from "./sections/ChartsColorSections";
import { DataSection } from "./sections/DataSection";
import { FoundationsSection } from "./sections/FoundationsSection";
import { HeadersSection } from "./sections/HeadersSection";
import { IconsSection } from "./sections/IconsSection";
import { InputsSection } from "./sections/InputsSection";
import { StructureSection } from "./sections/StructureSection";
import { FeedbackSection, TagsSection } from "./sections/TagsFeedbackSections";
import { TemplatesSection } from "./sections/TemplatesSection";
import "./UiShowcase.css";

export type UiShowcaseProps = LayoutElementProperties<UiShowcaseModel>;

/** Renders every vsw-ui token and component. Imports only from src/lib, so it shows what apps get. */
export default function UiShowcase(props: UiShowcaseProps): React.ReactElement {
    return (
        <LayoutElement {...props}>
            <VsuiThemeProvider>
                <ShowcaseErrorBoundary>
                    <Stack spacing={SPACE.xl} className="vsui-showcase">
                        <HeadersSection />
                        <ButtonsSection />
                        <InputsSection />
                        <TagsSection />
                        <FeedbackSection />
                        <StructureSection />
                        <CardsTreeSection />
                        <DataSection />
                        <ChartsSection />
                        <ColorSection />
                        <TemplatesSection />
                        <FoundationsSection />
                        <IconsSection />
                    </Stack>
                </ShowcaseErrorBoundary>
            </VsuiThemeProvider>
        </LayoutElement>
    );
}
