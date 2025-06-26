import * as vscode from 'vscode';

let myvar = 1;

export function activate(context: vscode.ExtensionContext) {
	// Comando para alternar myvar con tecla "m"
	const toggleCommand = vscode.commands.registerCommand('myExtension.toggleMyVar', () => {
		myvar = myvar === 1 ? 0 : 1;
		vscode.window.setStatusBarMessage(`myvar = ${myvar}`, 1000);
	});

	// Comando para insertar según el valor de myvar con tecla "n"
	const insertCommand = vscode.commands.registerCommand('myExtension.insertBasedOnMyVar', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			const selections = editor.selections;

			for (const selection of selections) {
				const position = selection.active;

				if (myvar === 0) {
					editBuilder.insert(position, 'n');
				} else {
					editBuilder.insert(position, '{}');
				}
			}
		}).then(() => {
			if (myvar === 1) {
				const editor = vscode.window.activeTextEditor;
				if (!editor) return;

				const newSelections = editor.selections.map(selection => {
					const newPos = selection.active.translate(0, 1);
					return new vscode.Selection(newPos, newPos);
				});

				editor.selections = newSelections;
			}
		});
	});

	context.subscriptions.push(toggleCommand, insertCommand);
}

export function deactivate() {}
