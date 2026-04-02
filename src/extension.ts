import * as vscode from 'vscode';

// SymbolKind values from the LSP specification
// https://learn.microsoft.com/en-us/dotnet/api/microsoft.visualstudio.languageserver.protocol.symbolkind
const SYMBOL_KINDS: { name: string; value: number }[] = [
    { name: 'Array', value: 18 },
    { name: 'Boolean', value: 17 },
    { name: 'Class', value: 5 },
    { name: 'Constant', value: 14 },
    { name: 'Constructor', value: 9 },
    { name: 'Enum', value: 10 },
    { name: 'EnumMember', value: 22 },
    { name: 'Event', value: 24 },
    { name: 'Field', value: 8 },
    { name: 'File', value: 1 },
    { name: 'Function', value: 12 },
    { name: 'Interface', value: 11 },
    { name: 'Key', value: 20 },
    { name: 'Method', value: 6 },
    { name: 'Module', value: 2 },
    { name: 'Namespace', value: 3 },
    { name: 'Null', value: 21 },
    { name: 'Number', value: 16 },
    { name: 'Object', value: 19 },
    { name: 'Operator', value: 25 },
    { name: 'Package', value: 4 },
    { name: 'Property', value: 7 },
    { name: 'String', value: 15 },
    { name: 'Struct', value: 23 },
    { name: 'TypeParameter', value: 26 },
    { name: 'Variable', value: 13 },
];

class SymbolKindItem extends vscode.TreeItem {
    constructor(name: string, value: number) {
        super(`${name} (${value})`, vscode.TreeItemCollapsibleState.None);
        this.tooltip = `SymbolKind.${name} = ${value}`;
        this.iconPath = new vscode.ThemeIcon(getSymbolIconId(name));
    }
}

function getSymbolIconId(kindName: string): string {
    return `symbol-${kindName.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()}`;
}

class SymbolKindTreeDataProvider implements vscode.TreeDataProvider<SymbolKindItem> {
    getTreeItem(element: SymbolKindItem): vscode.TreeItem {
        return element;
    }

    getChildren(): SymbolKindItem[] {
        return SYMBOL_KINDS.map(({ name, value }) => new SymbolKindItem(name, value));
    }
}

export function activate(context: vscode.ExtensionContext): void {
    const provider = new SymbolKindTreeDataProvider();
    context.subscriptions.push(
        vscode.window.registerTreeDataProvider('symbolKinds', provider)
    );
}

export function deactivate(): void {
    // nothing to clean up
}
