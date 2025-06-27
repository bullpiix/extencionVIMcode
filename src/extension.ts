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

	const insertJCommand = vscode.commands.registerCommand('myExtension.handleJKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('cursorUp');
				} else {
					editBuilder.insert(pos, 'j');
				}
			}
		});
	});

	// Comando para o
	const insert1Command = vscode.commands.registerCommand('myExtension.handle1Key', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					editBuilder.insert(pos, '\n');
				} else {
					const deletePos = pos.with({ character: Math.max(pos.character - 1, 0) });
					editBuilder.delete(new vscode.Range(deletePos, pos));
				}
			}
		});
	});

	// Comando para r
	const insertKCommand = vscode.commands.registerCommand('myExtension.handleKKey', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('cursorDown');
				} else {
					editBuilder.insert(pos, 'k');
				}
			}
		});
	});

	// Comando para q
	const handleLCommand = vscode.commands.registerCommand('myExtension.handleLKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('cursorRight');
				} else {
					editBuilder.insert(pos, 'l');
				}
			}
		}); 
	});
    const handleHCommand = vscode.commands.registerCommand('myExtension.handleHKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('cursorLeft');
				} else {
					editBuilder.insert(pos, 'h');
				}
			}
		}); 
	});
	const handleDCommand = vscode.commands.registerCommand('myExtension.handleDKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('undo');
				} else {
					editBuilder.insert(pos, 'd');
				}
			}
		}); 
	});
	const handleACommand = vscode.commands.registerCommand('myExtension.handleAKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('redo');
				} else {
					editBuilder.insert(pos, 'a');
				}
			}
		}); 
	})
	const handleSCommand = vscode.commands.registerCommand('myExtension.handleSKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('workbench.action.files.save');
				} else {
					editBuilder.insert(pos, 's');
				}
			}
		}); 
	})
	context.subscriptions.push(
		toggleCommand,
		insertJCommand,
		insert1Command,
		insertKCommand,
		handleLCommand,
		handleHCommand,
		handleACommand,
		handleSCommand,
		handleDCommand
	);
}

export function deactivate() {}
