<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <link rel="shortcut icon" href="assets/img/favicon.ico" type="image/x-icon">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown Editor Pro | Modern & Fast</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600&family=Fira+Code:wght@400;500&display=swap"
        rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="assets/css/style.css">
</head>

<body class="dark-theme">
    <div class="app-container">
        <header class="app-header">
            <div class="logo">
                <img src="assets/img/logo.png" alt="MD Editor Pro Logo" class="logo-img">
                <span>MD Editor <strong>Pro</strong></span>
            </div>
            <div class="toolbar">
                <button id="btn-new" title="Novo Arquivo"><i class="fas fa-file-alt"></i> Novo</button>
                <label for="file-upload" class="btn-secondary" title="Abrir Arquivo">
                    <i class="fas fa-folder-open"></i> Abrir
                    <input type="file" id="file-upload" accept=".md" hidden>
                </label>
                <button id="btn-save" class="btn-primary" title="Salvar no Servidor"><i class="fas fa-save"></i>
                    Salvar</button>
                <button id="btn-download" title="Baixar como HTML"><i class="fas fa-file-download"></i>
                    Exportar</button>
            </div>
        </header>

        <main class="editor-layout">
            <section class="editor-pane">
                <div class="pane-header">
                    <i class="fas fa-code"></i> Editor
                </div>
                <textarea id="markdown-input" spellcheck="false"
                    placeholder="Comece a escrever seu markdown aqui..."></textarea>
            </section>

            <section class="preview-pane">
                <div class="pane-header">
                    <i class="fas fa-eye"></i> Preview
                </div>
                <div id="html-output" class="markdown-body"></div>
            </section>
        </main>

        <footer class="app-footer">
            <div class="stats">
                <span id="char-count">0 caracteres</span> | <span id="word-count">0 palavras</span>
            </div>
            <div id="status-message">Pronto</div>
        </footer>
    </div>

    <!-- Scripts -->
    <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
    <script src="assets/js/app.js"></script>
</body>

</html>