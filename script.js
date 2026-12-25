const senhaCorretaBase64 = "Li4tLS0gLi4uLi0gLyAtLi4gLiAvIC0tLSAuLi0gLSAuLi0gLS4uLiAuLS4gLS0tIC8gLS4uIC4gLyAuLi0tLSAtLS0tLSAuLi0tLSAuLi4uLg==";

function verificar() {
    const input = document.getElementById("senha"); // ajuste para o id do seu input
    const mensagem = document.getElementById("mensagem"); // ajuste para o id do seu texto de resposta
    
    const tentativaLimpa = input.value.trim().replace(/\s+/g, ' ');

    if (btoa(tentativaLimpa) === senhaCorretaBase64) {
        mensagem.textContent = "ACESSO LIBERADO.";
        mensagem.style.color = "#33ff66";
        // Aqui você pode redirecionar para a página secreta:
        // window.location.href = "fase2.html";
    } else {
        mensagem.textContent = "ACESSO NEGADO.";
        mensagem.style.color = "#ff3333";
    }
}
