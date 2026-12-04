// ======================================================================
// API LOCAL (SEM SERVIDOR)
// ----------------------------------------------------------------------
// Objetivo: a página funcionar com duplo clique em index.html, sem
// executar nenhum comando (sem npm install e sem JSON Server).
//
// Como funciona:
//  1. A função apiFetch() tenta primeiro usar a API REST real
//     (JSON Server em http://localhost:3000), caso ela esteja rodando.
//  2. Se a API real não responder, a própria página simula a mesma API
//     (mesmas rotas e métodos: GET, POST, PATCH e DELETE), guardando os
//     dados no navegador (localStorage), com as mesmas mensagens do db.json.
//
// Assim todas as funcionalidades (Create, Read, Update, Delete) funcionam
// nos dois cenários, sem alterar o restante do código.
// ======================================================================

const CHAVE_ARMAZENAMENTO = "belosport_mensagens_forum";
const TEMPO_LIMITE_API_REAL = 1200; // milissegundos

// Dados iniciais (mesmo conteúdo do db.json)
const DADOS_INICIAIS = [
    {
        nome: "Carolina",
        email: "carolinagmail.com",
        mensagem: "Olá. Gostaria de saber sobre os próximos eventos gratuitos em Belo Horizonte.",
        dataEnvio: "2026-11-03T21:17:46.779Z",
        id: 1
    }
];

// "real" = JSON Server encontrado | "local" = API simulada no navegador
let modoApi = null;
let memoriaReserva = null; // usado apenas se o navegador bloquear o localStorage

// ---------- Armazenamento local ----------
function lerMensagensLocais() {
    try {
        const texto = localStorage.getItem(CHAVE_ARMAZENAMENTO);
        if (texto === null) {
            const iniciais = JSON.parse(JSON.stringify(DADOS_INICIAIS));
            localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(iniciais));
            return iniciais;
        }
        return JSON.parse(texto);
    } catch (erro) {
        if (memoriaReserva === null) {
            memoriaReserva = JSON.parse(JSON.stringify(DADOS_INICIAIS));
        }
        return memoriaReserva;
    }
}

function salvarMensagensLocais(lista) {
    try {
        localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(lista));
    } catch (erro) {
        memoriaReserva = lista;
    }
}

function respostaJson(dados, status) {
    return new Response(JSON.stringify(dados), {
        status: status,
        headers: { "Content-Type": "application/json" }
    });
}

// ---------- Simulação das rotas do JSON Server ----------
function apiSimulada(url, opcoes) {
    const metodo = ((opcoes && opcoes.method) || "GET").toUpperCase();
    const caminho = new URL(url, window.location.href).pathname;
    const partes = caminho.split("/").filter(Boolean); // ["mensagens_forum", "3"]

    if (partes[0] !== "mensagens_forum") {
        return respostaJson({}, 404);
    }

    const id = partes[1];
    const lista = lerMensagensLocais();
    const indice = id === undefined ? -1 : lista.findIndex((m) => String(m.id) === String(id));
    const corpo = opcoes && opcoes.body ? JSON.parse(opcoes.body) : {};

    if (metodo === "GET") {
        if (id === undefined) return respostaJson(lista, 200);
        return indice === -1 ? respostaJson({}, 404) : respostaJson(lista[indice], 200);
    }

    if (metodo === "POST" && id === undefined) {
        const proximoId = lista.reduce((maior, m) => Math.max(maior, Number(m.id) || 0), 0) + 1;
        const nova = Object.assign({}, corpo, { id: proximoId });
        lista.push(nova);
        salvarMensagensLocais(lista);
        return respostaJson(nova, 201);
    }

    if ((metodo === "PATCH" || metodo === "PUT") && id !== undefined) {
        if (indice === -1) return respostaJson({}, 404);
        lista[indice] = Object.assign({}, lista[indice], corpo, { id: lista[indice].id });
        salvarMensagensLocais(lista);
        return respostaJson(lista[indice], 200);
    }

    if (metodo === "DELETE" && id !== undefined) {
        if (indice === -1) return respostaJson({}, 404);
        lista.splice(indice, 1);
        salvarMensagensLocais(lista);
        return respostaJson({}, 200);
    }

    return respostaJson({}, 405);
}

// ---------- Descobre se o JSON Server real está disponível ----------
async function detectarModoApi(url) {
    if (modoApi !== null) return modoApi;

    // Abrindo por Live Server / servidor (http) ou por arquivo (file://)
    try {
        const controle = new AbortController();
        const temporizador = setTimeout(() => controle.abort(), TEMPO_LIMITE_API_REAL);
        const resposta = await fetch(url, { signal: controle.signal });
        clearTimeout(temporizador);
        modoApi = resposta.ok ? "real" : "local";
    } catch (erro) {
        modoApi = "local";
    }
    return modoApi;
}

// ---------- Função usada pelo script.js no lugar do fetch ----------
async function apiFetch(url, opcoes) {
    const modo = await detectarModoApi(url.split("/mensagens_forum")[0] + "/mensagens_forum");
    if (modo === "real") {
        return fetch(url, opcoes);
    }
    return apiSimulada(url, opcoes);
}

// Aviso discreto sobre o modo em uso (útil na avaliação)
async function mostrarAvisoModo(url) {
    const modo = await detectarModoApi(url.split("/mensagens_forum")[0] + "/mensagens_forum");
    const aviso = document.getElementById("aviso-api");
    if (!aviso) return;
    aviso.textContent = modo === "real"
        ? "Conectado à API REST (JSON Server) em execução."
        : "Modo local: as mensagens são salvas neste navegador, sem necessidade de servidor.";
}
