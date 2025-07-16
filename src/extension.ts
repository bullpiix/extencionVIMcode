import * as vscode from 'vscode';

let myvar = 1;
let lastCapturedIndentation = '';

function captureIndentation() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;

  const lineText = editor.document.lineAt(editor.selection.active.line).text;
  lastCapturedIndentation = lineText.match(/^\s*/)?.[0] ?? '';
}

function applyIndentation() {
  const editor = vscode.window.activeTextEditor;
  if (!editor) return;

  const line = editor.selection.active.line;
  const lineText = editor.document.lineAt(line).text;
  const textWithoutIndent = lineText.trimStart();

  editor.edit(editBuilder => {
    const range = new vscode.Range(
      new vscode.Position(line, 0),
      new vscode.Position(line, lineText.length)
    );
    editBuilder.replace(range, lastCapturedIndentation + textWithoutIndent);
  });
}
function colorCursor(color : string){
	const workbenchConfig = vscode.workspace.getConfiguration('workbench');
	const currentColors = workbenchConfig.get('colorCustomizations') || {};

		workbenchConfig.update(
			'colorCustomizations',
			{
				...currentColors,
				"editorCursor.foreground": color
			},
			vscode.ConfigurationTarget.Global
			);
	}
export function activate(context: vscode.ExtensionContext) {
	// Comando para alternar myvar (tecla m)
	const toggleCommand = vscode.commands.registerCommand('myExtension.toggleMyVar', async () => {
		
	if (myvar === 1) {
		myvar = 0;
		colorCursor('#FF00FF')
		} else {
		myvar = 1;
		vscode.commands.executeCommand('cancelSelection');
		colorCursor('#000000')
		}
		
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
				} if (myvar === 3) {
					editBuilder.insert(pos, '|');
					myvar = 1;
					colorCursor('#000000')
				}
			}
		});
	});

	// Comando para o
	const insert1Command = vscode.commands.registerCommand('myExtension.handle1Key', () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			editor.edit(editBuilder => {
				captureIndentation()
				editBuilder.insert(pos, '\n');
				}).then(() => {
					applyIndentation()
				});
		} if(myvar === 1) {
			const deletePos = pos.with({ character: Math.max(pos.character - 1, 0) });
			editor.edit(editBuilder => {
				editBuilder.delete(new vscode.Range(deletePos, pos));
			})
		}if (myvar === 2){
			editor.edit(editBuilder => {
				captureIndentation()
				editBuilder.insert(pos, '\n\n');
				}).then(() => {
					applyIndentation()
					vscode.commands.executeCommand('cursorUp');
				});
			myvar = 1;
			colorCursor('#000000')
		}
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
				} if (myvar === 3) {
					editBuilder.insert(pos, ';');
					myvar = 1;
					colorCursor('#000000')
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
				} if (myvar === 3) {
					editBuilder.insert(pos, ',');
					myvar = 1;
					colorCursor('#000000')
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
				} if (myvar === 3) {
					editBuilder.insert(pos, '?');
					myvar = 1;
					colorCursor('#000000')
				}
			}
		}); 
	});
	const handleDCommand = vscode.commands.registerCommand('myExtension.handleDKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

			const pos = editor.selection.active;
			if (myvar === 0) {
					vscode.commands.executeCommand('undo');
			} if (myvar === 1){
				editor.edit(editBuilder => {
				editBuilder.insert(pos, 'd');
				})
			}if (myvar === 3){
				editor.edit(editBuilder => {
				editBuilder.insert(pos, '!');
				})
				myvar = 1;
				colorCursor('#000000')
				myvar = 1;
			}if (myvar === 2){
				editor.edit(editBuilder => {
				editBuilder.insert(pos, '=');
				})
				myvar = 1;
				colorCursor('#000000')
			}	
		});
	const handleACommand = vscode.commands.registerCommand('myExtension.handleAKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
			const pos = editor.selection.active;
			if (myvar === 0) {
				vscode.commands.executeCommand('redo');
			} if (myvar === 1){
				editor.edit(editBuilder => {
				editBuilder.insert(pos, 'a');
				})
			}if (myvar === 3){
				editor.edit(editBuilder => {
				editBuilder.insert(pos, '""');
				}).then(() => {
					vscode.commands.executeCommand('cursorLeft');
				});
				myvar = 1;
				colorCursor('#000000')
			}if (myvar === 2){
				editor.edit(editBuilder => {
				editBuilder.insert(pos, '<');
				})
				myvar = 1;
				colorCursor('#000000')
				
			}
	})
	const handleSCommand = vscode.commands.registerCommand('myExtension.handleSKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		const pos = editor.selection.active;
		if (myvar === 0) {
			vscode.commands.executeCommand('workbench.action.files.save');
		} if (myvar === 1){
			editor.edit(editBuilder => {
			editBuilder.insert(pos, 's');
			})
		}if (myvar === 3){
			editor.edit(editBuilder => {
			editBuilder.insert(pos, '\'\'');
			}).then(() => {
				vscode.commands.executeCommand('cursorLeft');
			});
			myvar = 1;
			colorCursor('#000000')
		}if (myvar === 2){
			editor.edit(editBuilder => {
			editBuilder.insert(pos, '>');
			})
			myvar = 1;
			colorCursor('#000000')
		}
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
				}if (myvar ===3){
					vscode.commands.executeCommand('cursorEnd');
					myvar = 1;
					colorCursor('#000000')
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
				}if (myvar ===3){
					vscode.commands.executeCommand('cursorHome');
					myvar = 1;
					colorCursor('#000000')
				}
			}
		});  
	})

	const handleQCommand = vscode.commands.registerCommand('myExtension.handleQKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			vscode.commands.executeCommand('editor.action.clipboardCopyAction');
		} if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'q');
			})
		} if (myvar === 2) {
			vscode.commands.executeCommand('editor.action.clipboardCopyAction');
			vscode.commands.executeCommand('cancelSelection');
			myvar = 0;
		}if (myvar == 3){
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '{}');
				}).then(() => {
					vscode.commands.executeCommand('cursorLeft');
				});
			myvar = 1;
			colorCursor('#000000')
		}
	})
	const handleECommand = vscode.commands.registerCommand('myExtension.handleEKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			vscode.commands.executeCommand('editor.action.clipboardCutAction');
		}if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'e');
			})
		} if (myvar === 2) {
			vscode.commands.executeCommand('editor.action.clipboardCutAction');
			vscode.commands.executeCommand('cancelSelection');
			myvar = 0;
		}if (myvar == 3){
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '[]');
				}).then(() => {
					vscode.commands.executeCommand('cursorLeft');
				});
			myvar = 1;
			colorCursor('#000000')
		}
	})
    const handleWCommand = vscode.commands.registerCommand('myExtension.handleWKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'w');
				})
		}else{
			if(myvar === 3){
				editor.edit(editBuilder => {
				editBuilder.insert(pos, '()');
				}).then(() => {
					vscode.commands.executeCommand('cursorLeft');
				});
				myvar = 1;
				colorCursor('#000000')
			}else {
				vscode.commands.executeCommand('editor.action.clipboardPasteAction');
				myvar = 1;
				colorCursor('#000000')
			}}
	})
	const handleICommand = vscode.commands.registerCommand('myExtension.handleIKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;

		editor.edit(editBuilder => {
			for (const selection of editor.selections) {
				const pos = selection.active;
				if (myvar === 0) {
					myvar = 3 ;
				} if (myvar === 1) {
					editBuilder.insert(pos, 'i');
				} if (myvar === 2) {
					myvar = 1;
					colorCursor('#000000')
				}
			}
		});  
	})
	const handleNCommand = vscode.commands.registerCommand('myExtension.handleNKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			captureIndentation()
		} if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'n');
			})
		} if (myvar === 2) {
			vscode.commands.executeCommand('editor.action.clipboardCopyAction');
			vscode.commands.executeCommand('cancelSelection');
			myvar = 0;
		}if (myvar == 3){
			editor.edit(editBuilder => {
				editBuilder.insert(pos, ':');
				})
			myvar = 1;
			colorCursor('#000000')
		}
	})
	const handleUCommand = vscode.commands.registerCommand('myExtension.handleUKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			applyIndentation()
		} if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'u');
			})
		} if (myvar === 2) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '_');
				})
			myvar = 1;
			colorCursor('#000000')
		}if (myvar == 3){
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '.');
				})
			myvar = 1;
			colorCursor('#000000')
		}
	})
	const handleZCommand = vscode.commands.registerCommand('myExtension.handleZKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '#');	
			})
			myvar = 1;
			colorCursor('#000000')
		}if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'z');
			})
		} if (myvar === 2) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '%');
			})
			myvar = 1;
			colorCursor('#000000')
			
		}if (myvar == 3){
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '/');
				})
			myvar = 1;
			colorCursor('#000000')
		}
	})
	const handleXCommand = vscode.commands.registerCommand('myExtension.handleXKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '+');	
			})
			myvar = 1;
			colorCursor('#000000')
		}if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'x');
			})
		} if (myvar === 2) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '-');
			})
			myvar = 1;
			colorCursor('#000000')
		}if (myvar == 3){
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '*');
				})
			myvar = 1;
			colorCursor('#000000')
		}
	})
	const handleFCommand = vscode.commands.registerCommand('myExtension.handleFKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, '\\');	
			})
			myvar = 1;
			colorCursor('#000000')
		}if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'f');
			})
		} if (myvar === 2) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'f');
			})
			myvar = 1;
			colorCursor('#000000')
		}if (myvar == 3){
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'f');
				})
			myvar = 1;
			colorCursor('#000000')
		}
	})

	const handleCCommand = vscode.commands.registerCommand('myExtension.handleCKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			vscode.commands.executeCommand('editor.fold');
		}if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'c');
			})
		} if (myvar === 2) {
			vscode.commands.executeCommand('editor.unfold');
			myvar =0 
		}if (myvar == 3){
			vscode.commands.executeCommand('editor.foldAll');
			myvar =0 
		}
	})
	const handleRCommand = vscode.commands.registerCommand('myExtension.handleRKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			vscode.commands.executeCommand('workbench.action.closeActiveEditor');
		}if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'r');
			})
		} if (myvar === 2) {
			vscode.commands.executeCommand('workbench.action.togglePanel');
			myvar =0 
		}
	})

	const handleBCommand = vscode.commands.registerCommand('myExtension.handleBKey', async () => {
		const editor = vscode.window.activeTextEditor;
		if (!editor) return;
		const pos = editor.selection.active;
		if (myvar === 0) {
			const output = vscode.window.createOutputChannel('Mi Canal');
			output.show(true); // true = enfocar el panel
			output.appendLine('x   +  ||  z   #  ||  ma  <');
			output.appendLine('mx  -  ||  mz  %  ||  ua  ""');
			output.appendLine('ix  *  ||  iz  /  ||  iq  {}');
		  output.appendLine('is  \'\' ||  md  =  ||  iw  ()');
			output.appendLine('ms  >  ||  id  !  ||  ie  []');
			output.appendLine('ik  ;  ||  ij  |  ||  ih  ?');
			output.appendLine('ib  .  ||  in  :  ||  il  ,');
			output.appendLine('mb  _  ||  f   \  ||       ');
			
		}if (myvar === 1) {
			editor.edit(editBuilder => {
				editBuilder.insert(pos, 'b');
			})
		}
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
		handleUCommand,
		handleBCommand,
		handleNCommand,
		handleZCommand,
		handleXCommand,
		handleCCommand,
		handleICommand,
		handleRCommand,
		handleFCommand,
		handleDCommand
	);
}

export function deactivate() {}
