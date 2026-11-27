import { ComponentModelBase, serializable } from "@vertigis/web/models";

@serializable
export class UiShowcaseModel extends ComponentModelBase {
    protected override async _onInitialize(): Promise<void> {
        await super._onInitialize();
        this.title = "vsw-ui showcase";
    }
}

export default UiShowcaseModel;
