# 🐍 Recriando o Jogo da Cobrinha com JavaScript

Recriação moderna do clássico jogo da cobrinha inspirado nos celulares Nokia antigos, desenvolvida com **HTML5 Canvas**, **CSS3** e **JavaScript puro**.

## ✨ Funcionalidades

- **Visual Retrô Modernizado:** Paleta inspirada nas telas LCD clássicas (`#9bbc0f`), fonte arcade (`Press Start 2P`), tabuleiro escuro com cantos arredondados e elementos renderizados em bolinhas via Canvas (`arc`).
- **Velocidade Progressiva:** A cobrinha começa em ritmo controlável e acelera gradualmente a cada ponto conquistado, assim como nos aparelhos clássicos.
- **Layout Responsivo:** O tabuleiro adapta-se automaticamente a diferentes tamanhos de tela sem perder a proporção quadrada (`1:1`).
- **Favicon Personalizado:** Ícone próprio na aba do navegador.

## 🎮 Como Jogar

1. Abra o arquivo `index.html` no seu navegador (ou acesse o link publicado no GitHub Pages).
2. Utilize as **setas do teclado** (`↑`, `↓`, `←`, `→`) para guiar a cobrinha.
3. Colete as bolinhas laranjas para crescer e aumentar a velocidade — evite colidir com o próprio corpo!


## 🛠️ Tecnologias Utilizadas

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)

## 📁 Estrutura de Pastas

```text
snake/
├── assets/
│   └── favicon.png
├── scripts/
│   └── script.js
├── styles/
│   └── style.css
├── index.html
└── README.md
```
🚀 #Como Executar Localmente
Bash
Clone este repositório
git clone https://github.com/HigorCamposGit/Recriando-Snake-Game-com-JS.git

# Acesse a pasta do projeto
cd Recriando-Snake-Game-com-JS

# Abra o index.html no navegador de sua preferência

---
📝 Licença
Este projeto está sob a licença MIT. Sinta-se à vontade para usar, estudar e modificar.
---
```javascript
function update(event) {
    if (["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown"].includes(event.key)) {
        event.preventDefault();
    }

    const key = event.key;
    // ... restante do seu código atual
```
---

## 🤝 Conecte-se Comigo

<p align="center">
  <img src="https://github.com/HigorCamposGit.png" width="100px" style="border-radius: 50%;" alt="Foto de Higor de Campos" /><br />
  <b>Projeto atualizado por:</b> <a href="https://github.com/HigorCamposGit">Higor de Campos</a>
</p>

---
