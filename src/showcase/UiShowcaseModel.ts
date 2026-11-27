import { ComponentModelBase, serializable } from "@vertigis/web/models";

/** Theme ids from app/app.json branding. */
export type ShowcaseTheme = "light" | "dark";

@serializable
export class UiShowcaseModel extends ComponentModelBase {
    /** The viewer's current theme id. */
    async getTheme(): Promise<string> {
        return this.messages.operations.ui.getTheme.execute();
    }

    /** Switches the whole viewer (shell + widgets) through the host's own command. */
    async setTheme(id: ShowcaseTheme): Promise<void> {
        await this.messages.commands.ui.setTheme.execute(id);
    }

    /** Calls `onChange` whenever the theme changes from anywhere. Returns an unsubscribe function. */
    onThemeChanged(onChange: (id: string) => void): () => void {
        const handle = this.messages.events.ui.themeChanged.subscribe(id => onChange(id));
        return () => handle.remove();
    }

    protected override async _onInitialize(): Promise<void> {
        await super._onInitialize();
        this.title = "vsw-ui showcase";
    }
}

export default UiShowcaseModel;
