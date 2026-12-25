// Senha em Morse: 24 de outubro de 2025
const senhaCorreta = "..--- ....- / -.. . / --- ..- - ..- -... .-. --- / -.. . / ..--- ----- ..--- .....";

function escreverComEfeito(elemento, texto, cor) {
    elemento.style.color = cor;
    elemento.textContent = "";
    let i = 0;

    const intervalo = setInterval(() => {
        elemento.textContent += texto.charAt(i);
        i++;
        if (i >= texto.length) {
            clearInterval(intervalo);
        }
    }, 35);
}

function verificar(event) {
    event.preventDefault(); // Evita recarregar a página

    const input = document.getElementById("senha");
    const mensagem = document.getElementById("mensagem");
    const output = document.getElementById("output");

    const tentativaLimpa = input.value.trim().replace(/\s+/g, " ");

    if (tentativaLimpa === senhaCorreta) {
        escreverComEfeito(
            mensagem,
            "ACESSO LIBERADO. Arquivo descriptografado...",
            "#33ff66"
        );

        // Adiciona uma pista na tela após acertar
        setTimeout(() => {
            const pista = document.createElement("p");
            pista.textContent = "> LOG_02: Verifique o próximo canal no Discord.";
            pista.style.color = "#ffb000";
            pista.style.marginTop = "12px";
            output.appendChild(pista);
        }, 1600);
    } else {
        escreverComEfeito(
            mensagem,
            "ACESSO NEGADO. Chave inválida.",
            "#ff3333"
        );
    }
}
