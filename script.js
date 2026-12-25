// Senha em Morse: 24 de outubro de 2025
// (Dica: usar .replace(/\s+/g, ' ') evita erro se a pessoa digitar espaço duplo)
const senhaCorreta = "..--- ....- / -.. . / --- ..- - ..- -... .-. --- / -.. . / ..--- ----- ..--- .....";

function verificarSenha(entrada) {
    const tentativa = entrada.trim().replace(/\s+/g, ' ');
    
    if (tentativa === senhaCorreta) {
        // Aqui vai o código que libera o terminal / mostra a pista
        console.log("ACESSO LIBERADO");
    } else {
        // Aqui vai a mensagem de erro
        console.log("ACESSO NEGADO");
    }
}
