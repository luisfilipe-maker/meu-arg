// Senha em Morse: 24 de outubro de 2025
const SENHA_MORSE = "..--- ....- / -.. . / --- ..- - ..- -... .-. --- / -.. . / ..--- ----- ..--- .....";

// Sistema de arquivos virtual do ARG (edite os textos das pistas à vontade)
const VFS = {
    root: {
        "LEIA_ME.txt": "Bem-vindo ao nó recuperado.\nAbra logs/ para ver registros antigos e cofre/ para arquivos selados.",
        "anotacao_rapida.txt": "Nota: se o cofre pedir uma palavra-chave, confira o log_03.txt."
    },
    logs: {
        "log_01.txt": "[02:14] Falha de sincronia no setor norte.\nPista: o nome do reino aparece no caderno do GM.",
        "log_02.txt": "[03:09] Transmissão interceptada.\nCódigo parcial: 7E-44 (verificar no Discord).",
        "log_03.txt": "[04:00] Chave do cofre: ELDORIA"
    },
    cofre: {
        "arquivo_selado.dat": {
            locked: true,
            key: "ELDORIA",
            hint: "ARQUIVO CRIPTOGRAFADO. Digite a chave para descriptografar.",
            secret: "ACESSO AO COFRE CONCEDIDO.\nCoordenada final: Canal #arquivo-morto no Discord."
        }
    },
    trash: {
        "rascunho_antigo.bak": "Nada útil aqui... só um backup corrompido de 2025."
    }
};

let zCounter = 30;
let pastaAtual = "root";

function escreverComEfeito(elemento, texto, cor) {
    elemento.style.color = cor;
    elemento.textContent = "";
    let i = 0;

    const timer = setInterval(() => {
        elemento.textContent += texto.charAt(i);
        i++;
        if (i >= texto.length) clearInterval(timer);
    }, 28);
}

function verificar(event) {
    event.preventDefault();
    const input = document.getElementById("senha");
    const mensagem = document.getElementById("mensagem");
    const tentativa = input.value.trim().replace(/\s+/g, " ");

    if (tentativa === SENHA_MORSE) {
        escreverComEfeito(mensagem, "ACESSO LIBERADO. Carregando área de trabalho...", "#33ff66");
        setTimeout(() => {
            document.getElementById("boot-screen").classList.add("hidden");
            document.getElementById("desktop-screen").classList.remove("hidden");
            renderArquivos("root");
            atualizarTaskbar();
            iniciarRelogio();
        }, 900);
    } else {
        escreverComEfeito(mensagem, "ACESSO NEGADO. Chave Morse inválida.", "#ff3333");
    }
}

function focarJanela(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.remove("hidden");
    zCounter += 1;
    win.style.zIndex = zCounter;
    atualizarTaskbar();
}

function fecharJanela(id) {
    const win = document.getElementById(id);
    if (!win) return;
    win.classList.add("hidden");
    atualizarTaskbar();
}

function atualizarTaskbar() {
    const container = document.getElementById("taskbar-windows");
    container.innerHTML = "";

    const janelas = [
        { id: "win-explorer", label: "Arquivos" },
        { id: "win-viewer", label: "Visualizador" },
        { id: "win-terminal", label: "Console" }
    ];

    janelas.forEach((j) => {
        const el = document.getElementById(j.id);
        if (el && !el.classList.contains("hidden")) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.textContent = j.label;
            btn.onclick = () => focarJanela(j.id);
            container.appendChild(btn);
        }
    });
}

function renderArquivos(folder) {
    pastaAtual = folder;
    const lista = document.getElementById("file-list");
    lista.innerHTML = "";

    document.querySelectorAll(".folder-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.folder === folder);
    });

    const itens = VFS[folder] || {};
    Object.keys(itens).forEach((nome) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "file-item";
        btn.textContent = itens[nome]?.locked ? `[LOCK] ${nome}` : nome;
        btn.onclick = () => abrirArquivo(folder, nome);
        lista.appendChild(btn);
    });
}

function abrirArquivo(folder, nome) {
    const dado = VFS[folder]?.[nome];
    const title = document.getElementById("viewer-title");
    const pre = document.getElementById("viewer-content");
    const unlockBox = document.getElementById("vault-unlock");
    const keyInput = document.getElementById("vault-key");
    const unlockBtn = document.getElementById("vault-btn");

    title.textContent = `${folder}/${nome}`;
    keyInput.value = "";

    if (typeof dado === "object" && dado.locked) {
        pre.textContent = dado.hint;
        unlockBox.classList.remove("hidden");
        unlockBtn.onclick = () => {
            if (keyInput.value.trim().toUpperCase() === dado.key) {
                dado.locked = false;
                pre.textContent = dado.secret;
                unlockBox.classList.add("hidden");
                renderArquivos(folder);
            } else {
                pre.textContent = `${dado.hint}\n\n[ERRO] Chave incorreta.`;
            }
        };
    } else {
        unlockBox.classList.add("hidden");
        pre.textContent = typeof dado === "object" ? dado.secret : dado;
    }

    focarJanela("win-viewer");
}

function configurarArraste() {
    document.querySelectorAll(".window-bar[data-drag]").forEach((bar) => {
        const win = document.getElementById(bar.dataset.drag);
        let offsetX = 0;
        let offsetY = 0;
        let dragging = false;

        bar.addEventListener("mousedown", (e) => {
            if (e.target.classList.contains("win-close")) return;
            dragging = true;
            focarJanela(win.id);
            const rect = win.getBoundingClientRect();
            offsetX = e.clientX - rect.left;
            offsetY = e.clientY - rect.top;
        });

        window.addEventListener("mousemove", (e) => {
            if (!dragging) return;
            win.style.left = `${Math.max(0, e.clientX - offsetX)}px`;
            win.style.top = `${Math.max(0, e.clientY - offsetY)}px`;
        });

        window.addEventListener("mouseup", () => {
            dragging = false;
        });
    });
}

function configurarShell() {
    const form = document.getElementById("shell-form");
    const input = document.getElementById("shell-input");
    const out = document.getElementById("shell-output");

    const printLine = (txt) => {
        const div = document.createElement("div");
        div.textContent = txt;
        out.appendChild(div);
        out.scrollTop = out.scrollHeight;
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const raw = input.value.trim();
        input.value = "";
        if (!raw) return;

        printLine(`$ ${raw}`);
        const [cmd, arg] = raw.split(/\s+/);

        if (cmd === "help") {
            printLine("Comandos: help, ls [pasta], cat <pasta/arquivo>, clear");
        } else if (cmd === "ls") {
            const target = arg || pastaAtual;
            if (!VFS[target]) return printLine("Pasta não encontrada.");
            printLine(Object.keys(VFS[target]).join("  "));
        } else if (cmd === "cat" && arg && arg.includes("/")) {
            const [f, n] = arg.split("/");
            const item = VFS[f]?.[n];
            if (!item) return printLine("Arquivo não encontrado.");
            if (typeof item === "object" && item.locked) return printLine("Arquivo bloqueado no cofre.");
            printLine(typeof item === "object" ? item.secret : item);
        } else if (cmd === "clear") {
            out.innerHTML = "";
        } else {
            printLine("Comando desconhecido.");
        }
    });
}

function iniciarRelogio() {
    const clock = document.getElementById("clock");
    const tick = () => {
        const now = new Date();
        clock.textContent = now.toTimeString().slice(0, 5);
    };
    tick();
    setInterval(tick, 15000);
}

document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".desktop-icon").forEach((icon) => {
        icon.addEventListener("click", () => {
            const app = icon.dataset.app;
            if (app === "explorer") {
                renderArquivos("root");
                focarJanela("win-explorer");
            } else if (app === "terminal") {
                focarJanela("win-terminal");
            } else if (app === "readme") {
                abrirArquivo("root", "LEIA_ME.txt");
            } else if (app === "trash") {
                renderArquivos("trash");
                focarJanela("win-explorer");
            }
        });
    });

    document.querySelectorAll(".folder-btn").forEach((btn) => {
        btn.addEventListener("click", () => renderArquivos(btn.dataset.folder));
    });

    document.querySelectorAll(".win-close").forEach((btn) => {
        btn.addEventListener("click", () => fecharJanela(btn.dataset.close));
    });

    document.getElementById("start-btn").addEventListener("click", () => {
        focarJanela("win-explorer");
    });

    configurarArraste();
    configurarShell();
});
