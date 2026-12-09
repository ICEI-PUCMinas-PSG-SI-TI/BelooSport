document.addEventListener("DOMContentLoaded", async () => {
  const FORUM_KEY = "belosport_mensagens_forum";
  const NEWS_KEY = "belosport_newsletter_v1";

  const mensagensIniciais = [
    {
      id: 1,
      nome: "Carolina",
      email: "carolina@belosport.com.br",
      mensagem: "Olá! Gostaria de saber sobre os próximos eventos gratuitos e seletivas abertas em Belo Horizonte.",
      dataEnvio: "2026-11-03T21:17:46.779Z",
      donoId: "seed-carolina-01"
    }
  ];

  async function lerForum() {
    // 1. Tenta carregar mensagens do json-server (db.json) se estiver rodando
    if (typeof sincronizarComApi === "function") {
      const doServidor = await sincronizarComApi("mensagens_forum", "GET");
      if (Array.isArray(doServidor) && doServidor.length > 0) {
        localStorage.setItem(FORUM_KEY, JSON.stringify(doServidor));
        return doServidor;
      }
    }

    // 2. Fallback para localStorage
    const salvo = localStorage.getItem(FORUM_KEY);
    if (!salvo) {
      localStorage.setItem(FORUM_KEY, JSON.stringify(mensagensIniciais));
      return [...mensagensIniciais];
    }
    try {
      return JSON.parse(salvo);
    } catch {
      return [...mensagensIniciais];
    }
  }

  function salvarForum(lista) {
    localStorage.setItem(FORUM_KEY, JSON.stringify(lista));
  }

  let mensagens = await lerForum();
  let idEdicao = null;

  const formForum = document.getElementById("form-forum");
  const campoNome = document.getElementById("forum-nome");
  const campoEmail = document.getElementById("forum-email");
  const campoMsg = document.getElementById("forum-mensagem");
  const btnEnviar = document.getElementById("btn-enviar-forum");
  const btnCancelar = document.getElementById("btn-cancelar-forum");
  const avisoForum = document.getElementById("aviso-forum");
  const containerMsgs = document.getElementById("lista-mensagens-forum");

  const usuario = typeof obterUsuarioLogado === "function" ? obterUsuarioLogado() : null;
  const ehAdmin = typeof usuarioEhAdmin === "function" ? usuarioEhAdmin() : false;

  if (usuario) {
    campoNome.value = usuario.nome;
    campoEmail.value = usuario.email;
  }

  function usuarioPodeGerenciarMensagem(item) {
    if (!usuario || !item) return false;
    if (ehAdmin) return true;
    const mesmoId = item.donoId && item.donoId === usuario.id;
    const mesmoEmail = item.email && usuario.email && item.email.toLowerCase() === usuario.email.toLowerCase();
    return Boolean(mesmoId || mesmoEmail);
  }

  function mostrarAviso(el, texto, tipo) {
    el.textContent = texto;
    el.className = "aviso-inline " + tipo;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
      el.className = "aviso-inline";
    }, 4500);
  }

  function renderizarMensagens() {
    containerMsgs.innerHTML = "";

    const ordenadas = [...mensagens].sort((a, b) => new Date(b.dataEnvio) - new Date(a.dataEnvio));

    if (ordenadas.length === 0) {
      return;
    }

    ordenadas.forEach(item => {
      const card = document.createElement("article");
      card.className = "msg-card";
      const dataFmt = item.dataEnvio ? new Date(item.dataEnvio).toLocaleString("pt-BR") : "";
      const podeGerenciar = usuarioPodeGerenciarMensagem(item);

      card.innerHTML = `
        <div class="msg-card-header">
          <div>
            <span class="msg-autor">${item.nome}</span>
            <span class="msg-email">(${item.email})</span>
          </div>
          <span class="msg-data">${dataFmt}</span>
        </div>
        <p class="msg-corpo" style="margin-bottom: ${podeGerenciar ? "12px" : "0"};">${item.mensagem}</p>
        ${podeGerenciar ? `
          <div class="msg-acoes">
            <button type="button" class="btn-msg-acao" data-editar="${item.id}">Editar</button>
            <button type="button" class="btn-msg-acao excluir" data-excluir="${item.id}">Excluir</button>
          </div>
        ` : ""}
      `;

      if (podeGerenciar) {
        card.querySelector(`[data-editar="${item.id}"]`).addEventListener("click", () => {
          campoNome.value = item.nome;
          campoEmail.value = item.email;
          campoMsg.value = item.mensagem;
          idEdicao = item.id;
          btnEnviar.textContent = "SALVAR ALTERAÇÕES";
          btnCancelar.style.display = "inline-block";
          formForum.scrollIntoView({ behavior: "smooth" });
        });

        card.querySelector(`[data-excluir="${item.id}"]`).addEventListener("click", async () => {
          if (!confirm("Deseja realmente excluir esta mensagem?")) return;
          mensagens = mensagens.filter(m => m.id !== item.id);
          salvarForum(mensagens);

          // Envia DELETE para o json-server (db.json) se estiver ligado
          if (typeof sincronizarComApi === "function") {
            await sincronizarComApi("mensagens_forum", "DELETE", null, item.id);
          }

          if (idEdicao === item.id) cancelarEdicao();
          mostrarAviso(avisoForum, "Mensagem excluída com sucesso.", "sucesso");
          renderizarMensagens();
        });
      }

      containerMsgs.appendChild(card);
    });
  }

  function cancelarEdicao() {
    formForum.reset();
    if (usuario) {
      campoNome.value = usuario.nome;
      campoEmail.value = usuario.email;
    }
    idEdicao = null;
    btnEnviar.textContent = "PUBLICAR MENSAGEM";
    btnCancelar.style.display = "none";
  }

  btnCancelar.addEventListener("click", cancelarEdicao);

  // ==================== FÓRUM: CREATE / UPDATE ====================
  formForum.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const mensagem = campoMsg.value.trim();

    if (!nome || !email || !mensagem) {
      mostrarAviso(avisoForum, "Preencha nome, e-mail e mensagem.", "erro");
      return;
    }

    if (idEdicao === null) {
      const novaMensagem = {
        id: Date.now(),
        nome,
        email,
        mensagem,
        dataEnvio: new Date().toISOString(),
        donoId: usuario ? usuario.id : null
      };
      mensagens.push(novaMensagem);
      salvarForum(mensagens);

      // Envia POST para o json-server (db.json) se estiver ligado
      if (typeof sincronizarComApi === "function") {
        await sincronizarComApi("mensagens_forum", "POST", novaMensagem);
      }

      mostrarAviso(avisoForum, "Mensagem publicada no fórum!", "sucesso");
    } else {
      const idx = mensagens.findIndex(m => m.id === idEdicao);
      if (idx !== -1 && usuarioPodeGerenciarMensagem(mensagens[idx])) {
        const dadosAtualizados = {
          nome,
          email,
          mensagem,
          dataEnvio: new Date().toISOString()
        };
        mensagens[idx] = { ...mensagens[idx], ...dadosAtualizados };
        salvarForum(mensagens);

        // Envia PATCH para o json-server (db.json) se estiver ligado
        if (typeof sincronizarComApi === "function") {
          await sincronizarComApi("mensagens_forum", "PATCH", dadosAtualizados, idEdicao);
        }

        mostrarAviso(avisoForum, "Mensagem atualizada com sucesso!", "sucesso");
      }
    }

    cancelarEdicao();
    renderizarMensagens();
  });

  // ==================== NEWSLETTER: CREATE ====================
  const formNews = document.getElementById("form-newsletter-sobre");
  const inputNews = document.getElementById("newsletter-email-sobre");
  const avisoNews = document.getElementById("aviso-newsletter");

  formNews.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = inputNews.value.trim().toLowerCase();
    if (!email.includes("@")) {
      mostrarAviso(avisoNews, "Digite um e-mail válido.", "erro");
      return;
    }

    let listaNews = [];
    try {
      listaNews = JSON.parse(localStorage.getItem(NEWS_KEY)) || [];
    } catch {
      listaNews = [];
    }

    if (listaNews.some(n => n.email === email)) {
      mostrarAviso(avisoNews, "Este e-mail já está inscrito na newsletter!", "sucesso");
      inputNews.value = "";
      return;
    }

    const novaInscricao = {
      id: Date.now(),
      email,
      dataInscricao: new Date().toISOString()
    };

    listaNews.push(novaInscricao);
    localStorage.setItem(NEWS_KEY, JSON.stringify(listaNews));

    // Envia POST para o json-server (db.json) se estiver ligado
    if (typeof sincronizarComApi === "function") {
      await sincronizarComApi("newsletter", "POST", novaInscricao);
    }

    inputNews.value = "";
    mostrarAviso(avisoNews, "Inscrição confirmada! Você receberá nossas novidades.", "sucesso");
  });

  renderizarMensagens();
});