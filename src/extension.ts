import * as vscode from 'vscode';

let myvar = 1;

export function activate(context: vscode.ExtensionContext) {
	// Comando para alternar myvar (tecla m)
	const toggleCommand = vscode.commands.registerCommand('myExtension.toggleMyVar', async () => {
		if (myvar === 1) {
		myvar = 0;
		} else {
		myvar = 1;
		vscode.commands.executeCommand('cancelSelection');
		}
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
				} if (myvar === 1) {
					editBuilder.insert(pos, 'j');
				} if (myvar === 2) {
					vscode.commands.executeCommand('cursorUpSelect');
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
				} if (myvar === 1) {
					editBuilder.insert(pos, 'k');
				} if (myvar === 2) {
					vscode.commands.executeCommand('cursorDownSelect');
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
				} if (myvar === 1) {
					editBuilder.insert(pos, 'l');
				} if (myvar === 2) {
					vscode.commands.executeCommand('cursorRightSelect');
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
				} if (myvar === 1) {
					editBuilder.insert(pos, 'h');
				} if (myvar === 2) {
					vscode.commands.executeCommand('cursorLeftSelect');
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
	const handleMCommand = vscode.commands.registerCommand('myExtension.handleMKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					myvar = 2;
				}if (myvar === 1){ 
					editBuilder.insert(pos, 'm');
				}
			}
		}); 
	})
	const handlePCommand = vscode.commands.registerCommand('myExtension.handlePKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('cursorWordRight');
				} if (myvar === 1) {
					editBuilder.insert(pos, 'p');
				} if (myvar === 2) {
					vscode.commands.executeCommand('cursorWordRightSelect');
				}
			}
		});  
	} )
	const handleOCommand = vscode.commands.registerCommand('myExtension.handleOKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('cursorWordLeft');
				} if (myvar === 1) {
					editBuilder.insert(pos, 'o');
				} if (myvar === 2) {
					vscode.commands.executeCommand('cursorWordLeftSelect');
				}
			}
		});  
	})

	const handleQCommand = vscode.commands.registerCommand('myExtension.handleQKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('editor.action.clipboardCopyAction');
				} if (myvar === 1) {
					editBuilder.insert(pos, 'q');
				} if (myvar === 2) {
					vscode.commands.executeCommand('editor.action.clipboardCopyAction');
		            vscode.commands.executeCommand('cancelSelection');
					myvar = 0;
				}
			}
		});  
	})
	const handleECommand = vscode.commands.registerCommand('myExtension.handleEKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					vscode.commands.executeCommand('editor.action.clipboardCutAction');
				} if (myvar === 1) {
					editBuilder.insert(pos, 'e');
				} if (myvar === 2) {
					vscode.commands.executeCommand('editor.action.clipboardCutAction');
		            vscode.commands.executeCommand('cancelSelection');
					myvar = 0;
				}
			}
		});  
	})
    const handleWCommand = vscode.commands.registerCommand('myExtension.handleWKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 1) {
					editBuilder.insert(pos, 'w');
				} else {
					vscode.commands.executeCommand('editor.action.clipboardPasteAction');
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
		handleMCommand,
		handlePCommand,
		handleOCommand,
		handleQCommand,
		handleWCommand,
		handleECommand,
		handleDCommand
	);
}

export function deactivate() {}
