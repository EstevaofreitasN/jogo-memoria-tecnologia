# 🧠 Jogo da Memória de Tecnologia

Projeto de estudo de **Estevão Freitas**, formado pela ETEC em **Informática** e **Informática para Internet**.

Jogo da memória com as tecnologias estudadas na ETEC: HTML, CSS, JavaScript, Java, PHP, C++, SQL e MySQL.

- ⏱️ Tempo e número de jogadas
- 🎚️ Dois níveis: normal (6 pares) e difícil (8 pares)
- 🏆 Recorde salvo no navegador (`localStorage`)
- Feito só com **HTML, CSS e JavaScript puro**, sem biblioteca paga

## Como jogar

Dê dois cliques em `index.html`, clique em duas cartas e ache todos os pares no menor tempo.

## Arquivos

- `index.html` — título, placar, tabuleiro e botões
- `style.css` — grade de cartas e estados (virada/achada)
- `script.js` — embaralhar, virar cartas, comparar pares, relógio e recorde

## Como recriar por partes (passo a passo)

### Parte 1 — Tela
1. Crie `index.html` com placar, uma `div#tabuleiro` vazia e os botões.
2. Ligue `style.css` e `script.js`.

### Parte 2 — Cartas
1. No `style.css`, faça o tabuleiro em grade de 4 colunas.
2. Crie os estados `.virada` (branca) e `.achada` (verde).

### Parte 3 — Embaralhar
1. No `script.js`, liste as tecnologias e duplique a lista para formar pares.
2. Embaralhe com o método de trocar posições usando `Math.random()`.
3. Crie um botão por carta, escondendo o valor com `?`.

### Parte 4 — Regra do jogo
1. Guarde a primeira carta virada.
2. Na segunda, compare os valores: igual fica verde; diferente vira de volta após 800 ms.
3. Conte jogadas só quando virar a segunda carta.

### Parte 5 — Tempo e recorde
1. Conte os segundos com `setInterval`.
2. Ao achar todos os pares, pare o relógio e mostre a vitória.
3. Salve o menor tempo no `localStorage`.

### Parte 6 — Níveis
1. Guarde `totalPares` (6 ou 8) e recrie o tabuleiro ao trocar de nível.

## Ideias para evoluir depois

- Som ao acertar um par
- Cartas com emojis além dos nomes
- Ranking de melhores tempos
