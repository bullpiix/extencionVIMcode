
import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  // Mover hacia abajo
  const moveDown = vscode.commands.registerCommand('myExtension.moveDown', async () => {
    const input = await vscode.window.showInputBox({ prompt: "Mover hacia abajo n líneas" });
    const n = Number(input);

    if (isNaN(n)) {
      vscode.window.showErrorMessage("⚠️ Entrada inválida");
      return;
    }

    const editor = vscode.window.activeTextEditor;
    if (!editor) return;

    const newSelections = editor.selections.map(sel => {
      const newPos = sel.active.translate(n, 0);
      return new vscode.Selection(newPos, newPos);
    });

    editor.selections = newSelections;
  });

  // Mover hacia arriba
  const moveUp = vscode.commands.registerCommand('myExtension.moveUp', async () => {
    const input = await vscode.window.showInputBox({ prompt: "Mover hacia arriba n líneas" });
    const n = Number(input);

    if (isNaN(n)) {
      vscode.window.showErrorMessage("⚠️ Entrada inválida");
      return;
    }

    const editor = vscode.window.activeTextEditor;
    if (!editor) return;

    const newSelections = editor.selections.map(sel => {
      const newPos = sel.active.translate(-n, 0);
      return new vscode.Selection(newPos, newPos);
    });

    editor.selections = newSelections;
  });

  context.subscriptions.push(moveDown, moveUp);
}

export function deactivate() {}
