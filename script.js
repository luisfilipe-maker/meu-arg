const SENHA_CORRETA = "..--- ....- / .---- ----- / ..--- ----- ..--- ....."; // Depois trocamos por algo mais esperto

const campoSenha = document.getElementById("campoSenha");
const btnEnviar = document.getElementById("btnEnviar");
const feedback = document.getElementById("feedback");
const conteudoLiberado = document.getElementById("conteudoLiberado");

function verificarSenha() {
  const digitado = campoSenha.value.trim().toLowerCase();

  if (digitado === SENHA_CORRETA) {
    feedback.textContent = "Acesso concedido.";
    feedback.className = "sucesso";
    conteudoLiberado.classList.remove("oculto");
  } else {
    feedback.textContent = "Chave inválida. Tente novamente.";
    feedback.className = "erro";
    conteudoLiberado.classList.add("oculto");
  }
}

btnEnviar.addEventListener("click", verificarSenha);

// Permite apertar Enter no teclado
campoSenha.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    verificarSenha();
  }
});
