// Jogo da Memória de Tecnologia — JavaScript puro
const TODOS = ["HTML", "CSS", "JavaScript", "Java", "PHP", "C++", "SQL", "MySQL"];
let totalPares = 6;
let primeira = null;
let travado = false;
let jogadas = 0;
let paresAchados = 0;
let segundos = 0;
let relogio = null;

function embaralhar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

function atualizarPlacar() {
  document.getElementById("tempo").textContent = "Tempo: " + segundos + "s";
  document.getElementById("jogadas").textContent = "Jogadas: " + jogadas;
  document.getElementById("pares").textContent = "Pares: " + paresAchados + "/" + totalPares;
  const recorde = localStorage.getItem("recordeMemoria" + totalPares);
  document.getElementById("recorde").textContent = "Recorde: " + (recorde ? recorde + "s" : "—");
}

function novoJogo() {
  primeira = null; travado = false; jogadas = 0; paresAchados = 0; segundos = 0;
  clearInterval(relogio);
  relogio = setInterval(() => { segundos++; atualizarPlacar(); }, 1000);
  document.getElementById("mensagem").textContent = "";

  const cartas = embaralhar([...TODOS.slice(0, totalPares), ...TODOS.slice(0, totalPares)]);
  const tabuleiro = document.getElementById("tabuleiro");
  tabuleiro.innerHTML = "";

  cartas.forEach(valor => {
    const carta = document.createElement("button");
    carta.className = "carta";
    carta.textContent = "?";
    carta.dataset.valor = valor;
    carta.addEventListener("click", () => virar(carta));
    tabuleiro.appendChild(carta);
  });
  atualizarPlacar();
}

function virar(carta) {
  if (travado || carta.classList.contains("virada") || carta.classList.contains("achada")) return;
  carta.classList.add("virada");
  carta.textContent = carta.dataset.valor;

  if (!primeira) { primeira = carta; return; }

  jogadas++;
  if (primeira.dataset.valor === carta.dataset.valor) {
    primeira.classList.add("achada");
    carta.classList.add("achada");
    paresAchados++;
    primeira = null;
    atualizarPlacar();
    if (paresAchados === totalPares) vencer();
  } else {
    travado = true;
    const anterior = primeira;
    primeira = null;
    setTimeout(() => {
      anterior.classList.remove("virada"); anterior.textContent = "?";
      carta.classList.remove("virada"); carta.textContent = "?";
      travado = false;
    }, 800);
    atualizarPlacar();
  }
}

function vencer() {
  clearInterval(relogio);
  const chave = "recordeMemoria" + totalPares;
  const recorde = Number(localStorage.getItem(chave)) || Infinity;
  if (segundos < recorde) localStorage.setItem(chave, segundos);
  document.getElementById("mensagem").textContent =
    "🎉 Você venceu em " + segundos + "s com " + jogadas + " jogadas!";
  atualizarPlacar();
}

document.getElementById("novo-jogo").addEventListener("click", novoJogo);
document.getElementById("nivel").addEventListener("click", evento => {
  totalPares = totalPares === 6 ? 8 : 6;
  evento.target.textContent = totalPares === 6 ? "Nível difícil (8 pares)" : "Nível normal (6 pares)";
  novoJogo();
});

novoJogo();
