document.addEventListener('DOMContentLoaded', () => {
    const editor = document.getElementById('markdown-input');
    const preview = document.getElementById('html-output');
    const charCount = document.getElementById('char-count');
    const wordCount = document.getElementById('word-count');
    const statusMsg = document.getElementById('status-message');

    // Configura Marked.js
    marked.setOptions({
        breaks: true,
        gfm: true
    });

    // Função de Renderização
    const render = () => {
        const text = editor.value;
        preview.innerHTML = marked.parse(text);
        updateStats(text);
        localStorage.setItem('md_editor_content', text);
    };

    const updateStats = (text) => {
        const chars = text.length;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        charCount.textContent = `${chars} caracteres`;
        wordCount.textContent = `${words} palavras`;
    };

    const showStatus = (msg, type = 'info') => {
        statusMsg.textContent = msg;
        statusMsg.className = type;
        setTimeout(() => {
            statusMsg.textContent = 'Pronto';
            statusMsg.className = '';
        }, 3000);
    };

    // Eventos
    editor.addEventListener('input', render);

    // Novo Arquivo
    document.getElementById('btn-new').addEventListener('click', () => {
        if (confirm('Deseja iniciar um novo arquivo? As alterações não salvas serão perdidas.')) {
            editor.value = '';
            render();
            showStatus('Novo arquivo criado');
        }
    });

    // Abrir Arquivo
    document.getElementById('file-upload').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            const content = e.target.result;
            editor.value = content;
            render();
            showStatus(`Carregado: ${file.name} (${(file.size / 1024).toFixed(1)} KB)`, 'success');
            console.log("Arquivo carregado com sucesso, tamanho:", content.length);
        };
        reader.onerror = () => showStatus('Erro ao ler arquivo', 'error');
        reader.readAsText(file);
    });

    // Salvar no Servidor
    document.getElementById('btn-save').addEventListener('click', async () => {
        const content = editor.value;
        showStatus('Salvando...');

        try {
            const response = await fetch('api/save.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content })
            });

            const result = await response.json();
            if (result.success) {
                showStatus('Salvo no servidor!', 'success');
            } else {
                throw new Error(result.message);
            }
        } catch (error) {
            console.error(error);
            showStatus('Erro ao salvar: ' + error.message, 'error');
        }
    });

    // Baixar como HTML
    document.getElementById('btn-download').addEventListener('click', () => {
        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <title>Exported Markdown</title>
                <style>
                    body { font-family: system-ui, -apple-system, sans-serif; line-height: 1.6; padding: 2rem; max-width: 800px; margin: auto; }
                    pre { background: #f4f4f4; padding: 1rem; border-radius: 5px; overflow-x: auto; }
                    code { font-family: monospace; background: #eee; padding: 0.2rem 0.4rem; border-radius: 3px; }
                </style>
            </head>
            <body>
                ${preview.innerHTML}
            </body>
            </html>
        `;

        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'markdown-export.html';
        a.click();
        URL.revokeObjectURL(url);
        showStatus('HTML exportado!', 'success');
    });

    // Carregar do localStorage ao iniciar
    const savedContent = localStorage.getItem('md_editor_content');
    if (savedContent) {
        editor.value = savedContent;
        render();
    }
});
