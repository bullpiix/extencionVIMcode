import * as vscode from 'vscode';

let myvar = 1;

export function activate(context: vscode.ExtensionContext) {
	// Comando para alternar myvar (tecla m)
	const toggleCommand = vscode.commands.registerCommand('myExtension.toggleMyVar', async () => {
		myvar = myvar === 1 ? 0 : 1;

		// Cambiar el estilo del cursor
		const config = vscode.workspace.getConfiguration('editor');
		await config.update(
			'cursorStyle',
			myvar === 1 ? 'line' : 'block', // estilo del cursor
			vscode.ConfigurationTarget.Global
		);
	});

	// Comando para n
	const insertNCommand = vscode.commands.registerCommand('myExtension.insertBasedOnMyVar', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					editBuilder.insert(pos, 'n');
				} else {
					editBuilder.insert(pos, '{}');
				}
			}
		}).then(() => {
			if (myvar === 1) {
				const editor = vscode.window.activeTextEditor;
				if (!editor) return;
				editor.selections = editor.selections.map(sel =>
					new vscode.Selection(sel.active.translate(0, 1), sel.active.translate(0, 1))
				);
			}
		});
	});

	// Comando para o
	const insertOCommand = vscode.commands.registerCommand('myExtension.handleOKey', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					editBuilder.insert(pos, 'o');
				} else {
					const deletePos = pos.with({ character: Math.max(pos.character - 1, 0) });
					editBuilder.delete(new vscode.Range(deletePos, pos));
				}
			}
		});
	});

	// Comando para r
	const insertRCommand = vscode.commands.registerCommand('myExtension.handleRKey', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					editBuilder.insert(pos, 'r');
				} else {
					editBuilder.insert(pos, '\n');
				}
			}
		}).then(() => {
			if (myvar === 1) {
				const editor = vscode.window.activeTextEditor;
				if (!editor) return;
				editor.selections = editor.selections.map(sel =>
					new vscode.Selection(sel.active.translate(1, 0), sel.active.translate(1, 0))
				);
			}
		});
	});

	// Comando para q
	const handleQCommand = vscode.commands.registerCommand('myExtension.handleQKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		if (myvar === 0) {
			await editor.edit(editBuilder => {
				for (const selection of editor.selections) {
					const pos = selection.active;
					editBuilder.insert(pos, 'q');
				}
			});
		} else {
			// Ejecuta el comando de guardar archivo
			await vscode.commands.executeCommand('workbench.action.files.save');
			vscode.window.setStatusBarMessage(`Archivo guardado (myvar = 1)`, 1000);
		}
	});

	context.subscriptions.push(
		toggleCommand,
		insertNCommand,
		insertOCommand,
		insertRCommand,
		handleQCommand
	);
}

export function deactivate() {}
