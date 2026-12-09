document.addEventListener("DOMContentLoaded", async () => {
  const STORAGE_KEY = "belosport_cadastros_v1";

  const dadosIniciais = [
    {
      id: 1,
      tipoCadastro: "equipe",
      nome: "Ultimate BH",
      modalidade: "Ultimate Frisbee",
      responsavel: "Marcos Almeida",
      instagram: "@exemplo_ultimatebh",
      whatsapp: "(31) 91234-5678",
      localRegiao: "Parque Municipal (Centro-Sul) - Ambiente aberto",
      perfilIniciante: "Aula experimental sáb 9h · Intensidade moderada · Empresta discos",
      gratuidadeRegras: "Gratuito · Jogo de disco sem contato · Potencial de apoio local",
      tipoPratica: "Coletivo",
      faixaEtaria: "A partir de 16 anos",
      frequenciaHobby: "Treinos semanais e campeonatos locais",
      aceitaIniciantes: "Sim, iniciantes são bem-vindos com aula introdutória",
      custoEquipamentos: "Gratuito / Sem custo",
      seletivasIniciativas: "Seletivas no início da temporada",
      donoId: "seed-1"
    },
    {
      id: 2,
      tipoCadastro: "equipe",
      nome: "Peteca Pampulha",
      modalidade: "Peteca",
      responsavel: "Juliana Ribeiro",
      instagram: "@exemplo_petecapampulha",
      whatsapp: "(31) 98765-4321",
      localRegiao: "Orla da Pampulha • Belo Horizonte",
      perfilIniciante: "Aberto a iniciantes · Empresta peteca",
      gratuidadeRegras: "Gratuito · Prática recreativa e competitiva",
      tipoPratica: "Coletivo",
      faixaEtaria: "Livre",
      frequenciaHobby: "Hobby / Frequência flexível",
      aceitaIniciantes: "Sim, recebe iniciantes",
      custoEquipamentos: "Baixo custo",
      seletivasIniciativas: "Encontros abertos aos domingos",
      donoId: "seed-2"
    },
    {
      id: 3,
      tipoCadastro: "equipe",
      nome: "Slackline Mineiro",
      modalidade: "Slackline",
      responsavel: "Rafael Duarte",
      instagram: "@exemplo_slacklinemg",
      whatsapp: "(31) 99876-5432",
      localRegiao: "Praça da Liberdade / Parque Municipal • BH",
      perfilIniciante: "Fitas baixas para iniciantes · Equilíbrio e concentração",
      gratuidadeRegras: "Gratuito · Comunidade aberta",
      tipoPratica: "Individual",
      faixaEtaria: "A partir de 14 anos",
      frequenciaHobby: "Hobby / Frequência flexível",
      aceitaIniciantes: "Sim, recebe iniciantes",
      custoEquipamentos: "Gratuito / Sem custo",
      seletivasIniciativas: "Treinos abertos nos fins de semana",
      donoId: "seed-3"
    }
  ];

  async function carregarRegistros() {
    // 1. Tenta carregar do json-server (db.json) se estiver rodando localmente
    if (typeof sincronizarComApi === "function") {
      const doServidor = await sincronizarComApi("equipes", "GET");
      if (Array.isArray(doServidor) && doServidor.length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(doServidor));
        return doServidor;
      }
    }

    // 2. Fallback automático para localStorage (GitHub Pages ou duplo clique)
    const salvo = localStorage.getItem(STORAGE_KEY);
    if (!salvo) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dadosIniciais));
      return [...dadosIniciais];
    }
    try {
      return JSON.parse(salvo);
    } catch {
      return [...dadosIniciais];
    }
  }

  function salvarRegistros(lista) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  }

  let listaRegistros = await carregarRegistros();
  let tipoAtual = "equipe";
  let filtroVitrine = "todos";
  let idEmEdicao = null;

  const usuarioLogado = typeof obterUsuarioLogado === "function" ? obterUsuarioLogado() : null;
  const ehAdmin = typeof usuarioEhAdmin === "function" ? usuarioEhAdmin() : false;

  const avisoLogin = document.getElementById("aviso-login");
  const boxFormulario = document.getElementById("box-formulario");
  const btnIrLogin = document.getElementById("btn-ir-login");
  const painelRegistros = document.getElementById("painel-admin-registros");
  const tituloVitrine = document.getElementById("titulo-vitrine-registros");

  if (!usuarioLogado) {
    avisoLogin.style.display = "flex";
    boxFormulario.classList.add("bloqueado");
    const destino = encodeURIComponent(window.location.pathname.split("/").pop() + window.location.search);
    btnIrLogin.href = `login.html?redirect=${destino}`;
  } else {
    document.getElementById("campoResponsavel").value = usuarioLogado.nome;
    if (painelRegistros) {
      painelRegistros.style.display = "block";
      if (tituloVitrine) {
        tituloVitrine.textContent = ehAdmin
          ? "REGISTROS CADASTRADOS NO PORTAL (ADMIN)"
          : "MEUS CADASTROS NO PORTAL";
      }
    }
  }

  function usuarioPodeGerenciar(item) {
    if (!usuarioLogado || !item) return false;
    return ehAdmin || item.donoId === usuarioLogado.id;
  }

  const configsTipo = {
    equipe: {
      titulo: "CADASTRAR EQUIPE<br>ESPORTIVA",
      subtitulo: "Cadastre sua equipe, clube ou projeto esportivo em Belo Horizonte para avaliação e publicação no portal.",
      labelNome: "Nome da equipe *",
      placeholderNome: "Ex.: Locomotiva Flag",
      labelModalidade: "Esporte / Modalidade *",
      placeholderModalidade: "Selecione ou digite a modalidade",
      labelLocal: "Local de treino e Região de BH *",
      placeholderLocal: "Ex.: Parque Municipal (Centro-Sul) - Aberto",
      labelExtra1: "Iniciantes, Aula Experimental e Equipamentos",
      labelExtra2: "Gratuidade, Regras e Potencial de Apoio",
      labelExtra3: "Seletivas ou Projetos para Divulgar",
      botao: "ENVIAR CADASTRO"
    },
    atletica: {
      titulo: "CADASTRAR ATLÉTICA<br>UNIVERSITÁRIA",
      subtitulo: "Registre a associação atlética da sua faculdade em BH para divulgar treinos e seletivas aos estudantes.",
      labelNome: "Nome da Atlética *",
      placeholderNome: "Ex.: Atlética Pinguins ICEI",
      labelModalidade: "Faculdade / Instituição e Cursos *",
      placeholderModalidade: "Ex.: PUC Minas — TI e Exatas",
      labelLocal: "Campus / Local de Treino *",
      placeholderLocal: "Ex.: Complexo Esportivo PUC Coração Eucarístico",
      labelExtra1: "Modalidades oferecidas pela Atlética",
      labelExtra2: "Como participar / Processo seletivo",
      labelExtra3: "Eventos universitários e campeonatos",
      botao: "ENVIAR ATLÉTICA"
    },
    evento: {
      titulo: "DIVULGAR EVENTO<br>ESPORTIVO EM BH",
      subtitulo: "Envie sua corrida de rua, seletiva aberta, clínica ou campeonato para análise e inclusão no calendário do BelôSport.",
      labelNome: "Nome do Evento *",
      placeholderNome: "Ex.: Seletiva Aberta de Flag Football 2027",
      labelModalidade: "Modalidade do Evento *",
      placeholderModalidade: "Ex.: Corrida de Rua, Flag Football, Yoga...",
      labelLocal: "Data, Horário e Local em BH *",
      placeholderLocal: "Ex.: 20/03/2027 às 08h • Praça Nova da Pampulha",
      labelExtra1: "Plataforma de Inscrição (Sympla, TicketSports, Instagram)",
      labelExtra2: "Valor (Gratuito ou Pago) e Categorias",
      labelExtra3: "Link oficial de inscrição ou observações",
      botao: "ENVIAR EVENTO"
    },
    modalidade: {
      titulo: "SUGERIR NOVA<br>MODALIDADE EM BH",
      subtitulo: "Sentiu falta de algum esporte diferente no BelôSport? Sugira a modalidade e indique onde ela é praticada na cidade.",
      labelNome: "Nome da Modalidade Sugerida *",
      placeholderNome: "Ex.: Tchoukball, Corfebol, Parkour, Remo...",
      labelModalidade: "Categoria (Individual ou Coletivo) *",
      placeholderModalidade: "Ex.: Coletivo • Baixo impacto",
      labelLocal: "Onde é praticado em BH (se souber)",
      placeholderLocal: "Ex.: Parque das Mangabeiras ou Praça da Liberdade",
      labelExtra1: "Por que essa modalidade deveria entrar no portal?",
      labelExtra2: "Custo médio e nível de acesso para iniciantes",
      labelExtra3: "Grupos ou perfis que praticam em BH",
      botao: "ENVIAR SUGESTÃO"
    }
  };

  function aplicarTipoFormulario(tipo) {
    tipoAtual = tipo;
    const cfg = configsTipo[tipo] || configsTipo.equipe;

    document.querySelectorAll(".btn-tipo").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tipo === tipo);
    });

    document.getElementById("titulo-pagina").innerHTML = cfg.titulo;
    document.getElementById("subtitulo-pagina").textContent = cfg.subtitulo;
    document.getElementById("labelNome").textContent = cfg.labelNome;
    document.getElementById("campoNome").placeholder = cfg.placeholderNome;
    document.getElementById("labelModalidade").textContent = cfg.labelModalidade;
    document.getElementById("campoModalidade").placeholder = cfg.placeholderModalidade;
    document.getElementById("labelLocal").textContent = cfg.labelLocal;
    document.getElementById("campoLocalRegiao").placeholder = cfg.placeholderLocal;
    document.getElementById("labelExtra1").textContent = cfg.labelExtra1;
    document.getElementById("labelExtra2").textContent = cfg.labelExtra2;
    document.getElementById("labelExtra3").textContent = cfg.labelExtra3;

    if (idEmEdicao === null) {
      document.getElementById("botaoSalvar").textContent = cfg.botao;
    }

    document.querySelectorAll(".campo-so-equipe").forEach(el => {
      el.style.display = tipo === "equipe" ? "block" : "none";
    });
  }

  const urlParams = new URLSearchParams(window.location.search);
  const tipoUrl = urlParams.get("tipo");
  if (tipoUrl && configsTipo[tipoUrl]) {
    aplicarTipoFormulario(tipoUrl);
  } else {
    aplicarTipoFormulario("equipe");
  }

  document.querySelectorAll(".btn-tipo").forEach(btn => {
    btn.addEventListener("click", () => {
      if (idEmEdicao !== null) cancelarEdicao();
      aplicarTipoFormulario(btn.dataset.tipo);
    });
  });

  document.getElementById("campoWhatsapp").addEventListener("input", (e) => {
    let d = e.target.value.replace(/\D/g, "").slice(0, 11);
    if (d.length > 10) {
      e.target.value = `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    } else if (d.length > 6) {
      e.target.value = `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    } else if (d.length > 2) {
      e.target.value = `(${d.slice(0, 2)}) ${d.slice(2)}`;
    } else {
      e.target.value = d;
    }
  });

  function mostrarMensagem(texto, tipo) {
    const box = document.getElementById("mensagemFormulario");
    box.textContent = texto;
    box.className = "feedback-banner " + tipo;
  }

  function cancelarEdicao() {
    document.getElementById("formCadastroUnificado").reset();
    if (usuarioLogado) {
      document.getElementById("campoResponsavel").value = usuarioLogado.nome;
    }
    idEmEdicao = null;
    const selo = document.getElementById("seloModo");
    selo.textContent = "Modo: Novo cadastro";
    selo.classList.remove("editando");
    aplicarTipoFormulario(tipoAtual);
  }

  document.getElementById("botaoCancelar").addEventListener("click", () => {
    cancelarEdicao();
    document.getElementById("mensagemFormulario").style.display = "none";
  });

  // ==================== CREATE / UPDATE (SALVAR OU ATUALIZAR) ====================
  document.getElementById("formCadastroUnificado").addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!usuarioLogado) {
      mostrarMensagem("Você precisa entrar na sua conta antes de enviar.", "erro");
      return;
    }

    const nome = document.getElementById("campoNome").value.trim();
    const modalidade = document.getElementById("campoModalidade").value.trim();
    const responsavel = document.getElementById("campoResponsavel").value.trim();
    let instagram = document.getElementById("campoInstagram").value.trim().replace(/\s/g, "");
    const whatsapp = document.getElementById("campoWhatsapp").value.trim();
    const localRegiao = document.getElementById("campoLocalRegiao").value.trim();
    const perfilIniciante = document.getElementById("campoPerfilIniciante").value.trim();
    const gratuidadeRegras = document.getElementById("campoGratuidadeRegras").value.trim();
    const seletivasIniciativas = document.getElementById("campoSeletivasIniciativas").value.trim();
    const tipoPratica = document.getElementById("campoTipoPratica").value;
    const faixaEtaria = document.getElementById("campoFaixaEtaria").value.trim();
    const custoEquipamentos = document.getElementById("campoCustoEquipamentos").value;
    const frequenciaHobby = document.getElementById("campoFrequenciaHobby").value.trim();
    const aceitaIniciantes = document.getElementById("campoAceitaIniciantes").value.trim();

    if (nome.length < 3) {
      mostrarMensagem("Preencha o nome principal com pelo menos 3 caracteres.", "erro");
      document.getElementById("campoNome").focus();
      return;
    }
    if (modalidade.length < 2) {
      mostrarMensagem("Preencha o campo de modalidade / instituição.", "erro");
      document.getElementById("campoModalidade").focus();
      return;
    }
    if (responsavel.length < 3) {
      mostrarMensagem("Informe o nome do responsável.", "erro");
      document.getElementById("campoResponsavel").focus();
      return;
    }

    if (instagram && !instagram.startsWith("@")) {
      instagram = "@" + instagram;
    }

    const payload = {
      tipoCadastro: tipoAtual,
      nome,
      modalidade,
      responsavel,
      instagram,
      whatsapp,
      localRegiao,
      perfilIniciante,
      gratuidadeRegras,
      seletivasIniciativas,
      tipoPratica,
      faixaEtaria,
      custoEquipamentos,
      frequenciaHobby,
      aceitaIniciantes
    };

    if (idEmEdicao === null) {
      payload.id = Date.now();
      payload.donoId = usuarioLogado.id;
      listaRegistros.unshift(payload);
      salvarRegistros(listaRegistros);

      // Envia POST para o json-server (db.json) se estiver ligado
      if (typeof sincronizarComApi === "function") {
        await sincronizarComApi("equipes", "POST", payload);
      }

      mostrarMensagem("Cadastro enviado com sucesso! Você já pode visualizar, editar ou excluir seu registro logo abaixo.", "sucesso");
    } else {
      const idx = listaRegistros.findIndex(r => r.id === idEmEdicao);
      if (idx !== -1 && usuarioPodeGerenciar(listaRegistros[idx])) {
        listaRegistros[idx] = { ...listaRegistros[idx], ...payload };
        salvarRegistros(listaRegistros);

        // Envia PATCH para o json-server (db.json) se estiver ligado
        if (typeof sincronizarComApi === "function") {
          await sincronizarComApi("equipes", "PATCH", payload, idEmEdicao);
        }

        mostrarMensagem("Cadastro atualizado com sucesso!", "sucesso");
      }
    }

    cancelarEdicao();
    if (usuarioLogado) renderizarVitrine();
  });

  function editarRegistro(id) {
    const item = listaRegistros.find(r => r.id === id);
    if (!usuarioPodeGerenciar(item)) return;

    aplicarTipoFormulario(item.tipoCadastro || "equipe");
    idEmEdicao = id;

    document.getElementById("campoNome").value = item.nome || "";
    document.getElementById("campoModalidade").value = item.modalidade || "";
    document.getElementById("campoResponsavel").value = item.responsavel || "";
    document.getElementById("campoInstagram").value = item.instagram || "";
    document.getElementById("campoWhatsapp").value = item.whatsapp || "";
    document.getElementById("campoLocalRegiao").value = item.localRegiao || "";
    document.getElementById("campoPerfilIniciante").value = item.perfilIniciante || "";
    document.getElementById("campoGratuidadeRegras").value = item.gratuidadeRegras || "";
    document.getElementById("campoSeletivasIniciativas").value = item.seletivasIniciativas || "";
    document.getElementById("campoTipoPratica").value = item.tipoPratica || "Coletivo";
    document.getElementById("campoFaixaEtaria").value = item.faixaEtaria || "";
    document.getElementById("campoCustoEquipamentos").value = item.custoEquipamentos || "Gratuito / Sem custo";
    document.getElementById("campoFrequenciaHobby").value = item.frequenciaHobby || "";
    document.getElementById("campoAceitaIniciantes").value = item.aceitaIniciantes || "";

    const selo = document.getElementById("seloModo");
    selo.textContent = ehAdmin ? "Modo: Editando (Admin)" : "Modo: Editando seu cadastro";
    selo.classList.add("editando");
    document.getElementById("botaoSalvar").textContent = "ATUALIZAR REGISTRO";
    document.getElementById("box-formulario").scrollIntoView({ behavior: "smooth" });
  }

  // ==================== DELETE (EXCLUIR) ====================
  async function excluirRegistro(id) {
    const item = listaRegistros.find(r => r.id === id);
    if (!usuarioPodeGerenciar(item)) return;

    if (!confirm(`Excluir permanentemente "${item.nome}"?`)) return;

    listaRegistros = listaRegistros.filter(r => r.id !== id);
    salvarRegistros(listaRegistros);

    // Envia DELETE para o json-server (db.json) se estiver ligado
    if (typeof sincronizarComApi === "function") {
      await sincronizarComApi("equipes", "DELETE", null, id);
    }

    if (idEmEdicao === id) cancelarEdicao();
    mostrarMensagem("Registro excluído com sucesso.", "sucesso");
    renderizarVitrine();
  }

  const nomesTipoBadge = {
    equipe: "Equipe Esportiva",
    atletica: "Atlética",
    evento: "Evento",
    modalidade: "Sugestão de Modalidade"
  };

  function renderizarVitrine() {
    if (!usuarioLogado) return;
    const container = document.getElementById("vitrineRegistros");

    const visiveisParaUsuario = ehAdmin
      ? listaRegistros
      : listaRegistros.filter(r => r.donoId === usuarioLogado.id);

    const filtrados = filtroVitrine === "todos"
      ? visiveisParaUsuario
      : visiveisParaUsuario.filter(r => (r.tipoCadastro || "equipe") === filtroVitrine);

    document.getElementById("contadorRegistros").textContent =
      `${filtrados.length} ${filtrados.length === 1 ? "registro encontrado" : "registros encontrados"}`;

    container.innerHTML = "";

    if (filtrados.length === 0) {
      container.innerHTML = `<p class="sub-secao">Você ainda não possui cadastros nesta categoria.</p>`;
      return;
    }

    filtrados.forEach(item => {
      const tipoLabel = nomesTipoBadge[item.tipoCadastro || "equipe"] || "Equipe";
      const ehMeu = item.donoId === usuarioLogado.id;
      const card = document.createElement("article");
      card.className = ehMeu ? "reg-card meu-registro" : "reg-card";

      const badgeDono = ehMeu
        ? `<span class="badge-dono">Seu cadastro</span>`
        : `<span class="badge-dono">Admin</span>`;

      const linkIg = item.instagram
        ? `<a href="https://www.instagram.com/${item.instagram.replace("@", "")}" target="_blank" rel="noopener">${item.instagram}</a>`
        : "";
      const linkWpp = item.whatsapp
        ? `<a href="https://wa.me/55${item.whatsapp.replace(/\D/g, "")}" target="_blank" rel="noopener">${item.whatsapp}</a>`
        : "";

      card.innerHTML = `
        <div class="reg-card-top">
          <span class="badge-categoria">${tipoLabel}</span>
          ${badgeDono}
        </div>
        <h3>${item.nome}</h3>
        <p class="reg-meta"><strong>${item.modalidade}</strong> • Resp.: ${item.responsavel}</p>
        ${item.localRegiao ? `<p class="reg-detalhe"><strong>Local:</strong> ${item.localRegiao}</p>` : ""}
        ${item.perfilIniciante ? `<p class="reg-detalhe">${item.perfilIniciante}</p>` : ""}
        ${item.gratuidadeRegras ? `<p class="reg-detalhe">${item.gratuidadeRegras}</p>` : ""}
        <div class="reg-links">
          ${linkIg}
          ${linkWpp}
        </div>
      `;

      const acoes = document.createElement("div");
      acoes.className = "reg-acoes";

      const btnEd = document.createElement("button");
      btnEd.type = "button";
      btnEd.className = "btn-card-editar";
      btnEd.textContent = "Editar";
      btnEd.addEventListener("click", () => editarRegistro(item.id));

      const btnEx = document.createElement("button");
      btnEx.type = "button";
      btnEx.className = "btn-card-excluir";
      btnEx.textContent = "Excluir";
      btnEx.addEventListener("click", () => excluirRegistro(item.id));

      acoes.appendChild(btnEd);
      acoes.appendChild(btnEx);
      card.appendChild(acoes);
      container.appendChild(card);
    });
  }

  document.querySelectorAll(".pill-reg").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".pill-reg").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      filtroVitrine = pill.dataset.filtroReg;
      renderizarVitrine();
    });
  });

  if (usuarioLogado) {
    renderizarVitrine();
  }
});