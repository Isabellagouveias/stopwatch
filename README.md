# Stopwatch

Cronômetro em HTML, CSS e JavaScript (módulos ES), com separação clara de responsabilidades, tempo baseado em `performance.now()` (sem deriva), exibição **MM:SS.mmm**, estado acessível e atalhos de teclado.

## Atalhos

| Tecla   | Ação              |
| ------- | ----------------- |
| `Space` | Iniciar ou pausar |
| `R`     | Zerar (reset)     |

## Estrutura

| Caminho                     | Função                                          |
| --------------------------- | ----------------------------------------------- |
| `index.html`                | Marcação semântica e entrada do script          |
| `css/styles.css`            | Estilos e variáveis CSS                         |
| `assets/images/`            | Imagens (ex.: `watch.png` para o favicon)       |
| `js/Stopwatch.js`           | Lógica do cronômetro (sem DOM)                  |
| `js/formatTime.js`          | Partes do display e rótulos para leitor de tela |
| `js/StopwatchController.js` | Ligação ao DOM e eventos                        |
| `js/main.js`                | Inicialização                                   |

<img width="2553" height="990" alt="image" src="https://github.com/user-attachments/assets/53c64765-61d5-411a-a373-e01b73215e2e" />
