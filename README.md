# 🧠 Jogo da Memória de Tecnologia

Jogo web desenvolvido por **Estevão Freitas**, formado pela ETEC em Informática e Informática para Internet.

## Funcionalidades

- Cartas com HTML, CSS, JavaScript, Java, PHP, C++, SQL e MySQL
- Tempo de partida e contador de jogadas
- Níveis normal (6 pares) e difícil (8 pares)
- Recorde local salvo com `localStorage`
- Sem dependências externas

## Tecnologias

HTML, CSS e JavaScript.

## Estrutura

- `index.html` — interface, placar, tabuleiro e controles
- `style.css` — grade de cartas e estados visuais
- `script.js` — embaralhamento, regras, temporizador e recorde

## Execução

Abrir `index.html` no navegador e selecionar duas cartas por jogada até formar todos os pares.

## Funcionamento interno

### 1. Geração do tabuleiro
A lista de tecnologias é duplicada para formar pares e embaralhada por trocas aleatórias de posição. Cada carta é um botão com o valor armazenado em `dataset`.

### 2. Regras de jogada
A primeira carta selecionada é mantida virada. Na segunda, os valores são comparados: pares corretos permanecem revelados; pares diferentes retornam ao estado inicial após 800 ms, com bloqueio temporário de novas seleções.

### 3. Tempo e recorde
O tempo é atualizado a cada segundo com `setInterval`. Ao concluir o tabuleiro, o menor tempo por nível é persistido no `localStorage`.

### 4. Níveis
A quantidade de pares é controlada por `totalPares` (6 ou 8) e o tabuleiro é regenerado a cada troca de nível.

## Evoluções previstas

- Efeitos sonoros de acerto e vitória
- Histórico de melhores tempos
- Temas visuais alternativos
