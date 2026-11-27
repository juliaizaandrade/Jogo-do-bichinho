let lanches = 0;

const botao = document.getElementById("btn-lanche");
const contadorTexto = document.getElementById("contador");
const mensagemTexto = document.getElementById("mensagem");

botao.addEventListener("click", () => {
  lanches++;
  contadorTexto.textContent = "Lanches: " + lanches;

  if (lanches >= 5) {
    mensagemTexto.textContent = "🎉 Seu bichinho está feliz!";
  }
});
let felicidade = 0;

const btnLanche = document.getElementById("btn-lanche");
const btnBrincar = document.getElementById("btn-brincar");
const btnRecomecar = document.getElementById("btn-recomecar");
const contadorTexto = document.getElementById("contador");
const mensagemTexto = document.getElementById("mensagem");

function atualizarJogo() {
  contadorTexto.textContent = "Felicidade: " + felicidade;

  if (felicidade >= 5) {
    mensagemTexto.textContent = "🎉 Seu bichinho está feliz!";
    btnLanche.disabled = true;
    btnBrincar.disabled = true;
  }
}

btnLanche.addEventListener("click", () => {
  felicidade += 1;
  atualizarJogo();
});

btnBrincar.addEventListener("click", () => {
  felicidade += 2;
  atualizarJogo();
});

btnRecomecar.addEventListener("click", () => {
  felicidade = 0;
  contadorTexto.textContent = "Felicidade: 0";
  mensagemTexto.textContent = "";
  btnLanche.disabled = false;
  btnBrincar.disabled = false;
});
