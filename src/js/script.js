// ======================================
// CONFIGURAÇÃO DA API
// A página funciona com duplo clique em index.html (sem comandos).
// Se o JSON Server estiver rodando em localhost:3000, ele é usado;
// caso contrário, js/api-local.js simula a mesma API no navegador.
// ======================================

const API_URL = "http://localhost:3000/mensagens_forum";

// ELEMENTOS HTML
const formulario = document.getElementById("form-mensagem");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoMensagem = document.getElementById("mensagem");
const listaMensagens = document.getElementById("mensagens");
const formularioNewsletter = document.getElementById("form-newsletter");

let mensagemEmEdicao = null;

const botaoEnviar = formulario.querySelector('button[type="submit"]');

const botaoCancelar = document.createElement("button");
botaoCancelar.type = "button";
botaoCancelar.textContent = "Cancelar edição";
botaoCancelar.hidden = true;
formulario.appendChild(botaoCancelar);

// ======================================
// READ: CARREGAR MENSAGENS DA API
// ======================================
async function carregarMensagens() {
    try {
        const resposta = await apiFetch(API_URL);

        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status} ao consultar a API.`);
        }

        const mensagens = await resposta.json();
        listaMensagens.innerHTML = "";

        mensagens.sort((a, b) => new Date(b.dataEnvio) - new Date(a.dataEnvio));

        if (mensagens.length === 0) {
            listaMensagens.textContent =
                "Ainda não existem mensagens. Seja a primeira pessoa a participar!";
            return;
        }

        mensagens.forEach(exibirMensagem);
    } catch (erro) {
        console.error("Erro ao carregar mensagens:", erro);
        listaMensagens.textContent =
            "Não foi possível carregar o fórum. Recarregue a página e tente novamente.";
    }
}

// ======================================
// APRESENTAR MENSAGEM NA INTERFACE
// ======================================
function exibirMensagem(mensagem) {
    const cartao = document.createElement("article");
    cartao.className = "painel-mensagem";

    const nome = document.createElement("h3");
    nome.textContent = mensagem.nome;

    const email = document.createElement("p");
    email.textContent = mensagem.email;

    const texto = document.createElement("p");
    texto.textContent = mensagem.mensagem;

    const data = document.createElement("small");
    data.textContent = mensagem.dataEnvio
        ? "Enviado em: " + new Date(mensagem.dataEnvio).toLocaleString("pt-BR")
        : "";

    const botoes = document.createElement("div");
    botoes.className = "botoes-mensagem";

    const botaoEditar = document.createElement("button");
    botaoEditar.type = "button";
    botaoEditar.textContent = "Editar";
    botaoEditar.dataset.acao = "editar";
    botaoEditar.dataset.id = mensagem.id;

    const botaoExcluir = document.createElement("button");
    botaoExcluir.type = "button";
    botaoExcluir.textContent = "Excluir";
    botaoExcluir.dataset.acao = "excluir";
    botaoExcluir.dataset.id = mensagem.id;

    botoes.append(botaoEditar, botaoExcluir);
    cartao.append(nome, email, texto, data, botoes);
    listaMensagens.appendChild(cartao);
}

// ======================================
// CREATE / UPDATE: CADASTRAR OU EDITAR
// ======================================
formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const mensagem = campoMensagem.value.trim();

    if (!nome || !email || !mensagem) {
        mostrarAviso("Preencha todos os campos.", "erro");
        return;
    }

    const dados = {
        nome,
        email,
        mensagem,
        dataEnvio: new Date().toISOString()
    };

    try {
        const estaEditando = mensagemEmEdicao !== null;
        const url = estaEditando ? `${API_URL}/${mensagemEmEdicao}` : API_URL;

        const resposta = await apiFetch(url, {
            method: estaEditando ? "PATCH" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dados)
        });

        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status} ao salvar a mensagem.`);
        }

        mostrarAviso(estaEditando
            ? "Mensagem atualizada com sucesso!"
            : "Mensagem enviada com sucesso!");

        formulario.reset();
        mensagemEmEdicao = null;
        botaoEnviar.textContent = "ENVIAR MENSAGEM";
        botaoCancelar.hidden = true;

        await carregarMensagens();
    } catch (erro) {
        console.error("Erro ao salvar mensagem:", erro);
        mostrarAviso("Não foi possível salvar a mensagem.", "erro");
    }
});

// ======================================
// CANCELAR EDIÇÃO
// ======================================
botaoCancelar.addEventListener("click", function () {
    formulario.reset();
    mensagemEmEdicao = null;
    botaoEnviar.textContent = "ENVIAR MENSAGEM";
    botaoCancelar.hidden = true;
});

// ======================================
// UPDATE / DELETE: EDITAR E EXCLUIR
// ======================================
listaMensagens.addEventListener("click", async function (evento) {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const id = botao.dataset.id;
    const acao = botao.dataset.acao;

    try {
        if (acao === "editar") {
            const resposta = await apiFetch(`${API_URL}/${id}`);
            if (!resposta.ok) {
                throw new Error(`Erro HTTP ${resposta.status} ao buscar a mensagem.`);
            }

            const mensagem = await resposta.json();
            campoNome.value = mensagem.nome;
            campoEmail.value = mensagem.email;
            campoMensagem.value = mensagem.mensagem;
            mensagemEmEdicao = id;
            botaoEnviar.textContent = "SALVAR ALTERAÇÕES";
            botaoCancelar.hidden = false;
            formulario.scrollIntoView({ behavior: "smooth" });
        }

        if (acao === "excluir") {
            const confirmar = await confirmarAcao("Deseja realmente excluir esta mensagem?");
            if (!confirmar) return;

            const resposta = await apiFetch(`${API_URL}/${id}`, { method: "DELETE" });
            if (!resposta.ok) {
                throw new Error(`Erro HTTP ${resposta.status} ao excluir a mensagem.`);
            }

            mostrarAviso("Mensagem excluída com sucesso!");
            await carregarMensagens();
        }
    } catch (erro) {
        console.error("Erro na operação do fórum:", erro);
        mostrarAviso("Não foi possível realizar esta operação.", "erro");
    }
});

// NEWSLETTER: formulário mantido visualmente; não integra o requisito 8.
if (formularioNewsletter) {
    formularioNewsletter.addEventListener("submit", function (evento) {
        evento.preventDefault();
        mostrarAviso("O cadastro da newsletter será integrado ao requisito correspondente.");
    });
}

// EVENTO DE CARREGAMENTO DA PÁGINA
// O script é carregado no final do body, por isso podemos iniciar a consulta aqui.
document.addEventListener("DOMContentLoaded", function () {
    mostrarAvisoModo(API_URL);
    carregarMensagens();
});


// ======================================
// AVISOS NA PÁGINA (no lugar de alert e confirm)
// Funcionam em qualquer navegador e não são bloqueados.
// ======================================
function mostrarAviso(texto, tipo) {
    let aviso = document.getElementById("aviso-flutuante");
    if (!aviso) {
        aviso = document.createElement("div");
        aviso.id = "aviso-flutuante";
        aviso.setAttribute("role", "status");
        aviso.setAttribute("aria-live", "polite");
        document.body.appendChild(aviso);
    }
    aviso.textContent = texto;
    aviso.className = "aviso-flutuante visivel" + (tipo === "erro" ? " erro" : "");
    clearTimeout(aviso.temporizador);
    aviso.temporizador = setTimeout(function () {
        aviso.classList.remove("visivel");
    }, 3500);
}

function confirmarAcao(texto) {
    return new Promise(function (resolver) {
        const fundo = document.createElement("div");
        fundo.className = "confirmacao-fundo";

        const caixa = document.createElement("div");
        caixa.className = "confirmacao-caixa";
        caixa.setAttribute("role", "alertdialog");
        caixa.setAttribute("aria-modal", "true");

        const mensagem = document.createElement("p");
        mensagem.textContent = texto;

        const botoes = document.createElement("div");
        botoes.className = "confirmacao-botoes";

        const botaoNao = document.createElement("button");
        botaoNao.type = "button";
        botaoNao.textContent = "Cancelar";

        const botaoSim = document.createElement("button");
        botaoSim.type = "button";
        botaoSim.textContent = "Excluir";
        botaoSim.className = "confirmacao-sim";

        function fechar(resposta) {
            document.removeEventListener("keydown", aoPressionarTecla);
            fundo.remove();
            resolver(resposta);
        }
        function aoPressionarTecla(evento) {
            if (evento.key === "Escape") fechar(false);
        }

        botaoNao.addEventListener("click", function () { fechar(false); });
        botaoSim.addEventListener("click", function () { fechar(true); });
        document.addEventListener("keydown", aoPressionarTecla);

        botoes.append(botaoNao, botaoSim);
        caixa.append(mensagem, botoes);
        fundo.appendChild(caixa);
        document.body.appendChild(fundo);
        botaoSim.focus();
    });
}
