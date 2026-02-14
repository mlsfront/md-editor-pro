# 🥷 Markdown Editor Pro

![MD Editor Pro Logo](assets/img/logo.png)

Um editor de Markdown moderno, rápido e elegante, focado em produtividade e experiência do usuário (UX). Desenvolvido para rodar perfeitamente em ambientes locais como XAMPP ou servidores Apache com suporte a PHP.

---

## ✨ Características Premium

*   **🎨 Design de Alto Nível**: Interface com efeitos de *Glassmorphism*, Dark Mode nativo e tipografia otimizada.
*   **⚡ Live Preview**: Renderização instantânea em tempo real enquanto você digita.
*   **📂 Gestão de Arquivos**:
    *   Suporte para abrir arquivos `.md` locais.
    *   Criação de novos arquivos "do zero".
    *   Salvamento persistente no servidor (diretório `storage/`).
*   **🌐 Exportação Inteligente**: Converta e baixe seus documentos Markdown diretamente como arquivos HTML prontos para uso.
*   **💾 Auto-Save**: Proteção contra perda de dados através do `localStorage` do navegador.
*   **📝 Estatísticas em Tempo Real**: Contador de caracteres e palavras integrado.

## 🚀 Tecnologias Utilizadas

*   **Frontend**: HTML5 Semântico, CSS3 (Custom Properties e Glassmorphism), JavaScript Vanilla.
*   **Markdown Engine**: [Marked.js](https://marked.js.org/) para uma renderização rápida e robusta.
*   **Ícones**: [Font Awesome 6](https://fontawesome.com/).
*   **Tipografia**: [Outfit](https://fonts.google.com/specimen/Outfit) (UI) e [Fira Code](https://fonts.google.com/specimen/Fira+Code) (Editor).
*   **Backend**: PHP 8.2+ para persistência de arquivos no servidor.

## 🛠️ Instalação e Configuração

1.  Clone este repositório no seu diretório `htdocs` (Ex: `/opt/lampp/htdocs/`):
    ```bash
    git clone https://github.com/mlsfront/md-editor-pro.git
    ```
2.  Certifique-se de que o diretório `storage/` tem permissões de escrita:
    ```bash
    chmod 777 storage/
    ```
3.  Acesse através do navegador:
    ```
    http://localhost/md-editor-pro
    ```

## 📂 Estrutura do Projeto

```text
md-editor-pro/
├── api/
│   └── save.php        # Endpoint para salvamento via AJAX
├── assets/
│   ├── css/            # Estilos Premium
│   ├── img/            # Ativos visuais e Logo Ninja
│   └── js/             # Lógica da aplicação
├── storage/            # Arquivos .md salvos no servidor
├── index.php           # Interface Principal
└── README.md           # Você está aqui!
```

---

## 🤝 Contribuição

Contribuições são o que fazem a comunidade open source um lugar incrível para aprender, inspirar e criar. Qualquer contribuição que você fizer será **muito apreciada**.

1. Faça um Fork do projeto
2. Crie uma Branch para sua Feature (`git checkout -b feature/AmazingFeature`)
3. Faça o Commit de suas mudanças (`git commit -m 'feat: Add some AmazingFeature'`)
4. Faça o Push para a Branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📜 Licença

Distribuído sob a licença MIT. Veja `LICENSE` para mais informações.

---
**Desenvolvido com 💙 por [Marcus](https://github.com/mlsfront)**
