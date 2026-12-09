// Test double for the types-only `obsidian` package, aliased in
// esbuild.test.mjs so bundled tests can import modules that reference
// Obsidian classes without the Obsidian runtime.
export class Plugin {
	app: unknown;
	manifest: unknown;

	constructor(app: unknown, manifest: unknown) {
		this.app = app;
		this.manifest = manifest;
	}

	async loadData(): Promise<unknown> {
		return {};
	}

	async saveData(_data: unknown): Promise<void> {}

	registerEditorExtension(_extension: unknown): void {}

	addCommand(_command: unknown): void {}

	addSettingTab(_tab: unknown): void {}

	registerEvent(_event: unknown): void {}
}

export class PluginSettingTab {
	constructor(_app: unknown, _plugin: unknown) {}
}

export class MarkdownView {
	editor: unknown = {};
}

export class Setting {
	constructor(_containerEl: unknown) {}
}

export class Notice {
	constructor(_message: string) {}
}
