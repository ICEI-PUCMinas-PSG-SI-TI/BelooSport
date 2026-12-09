const BELOSPORT_USERS_KEY = "belosport_usuarios_v1";
const BELOSPORT_SESSION_KEY = "belosport_sessao_v1";

const CONTAS_PADRAO = [
  {
    id: "admin-belosport-01",
    nome: "Admin BelôSport",
    email: "admin@belosport.com.br",
    senha: "admin123",
    isAdmin: true
  },
  {
    id: "user-pedro-01",
    nome: "Pedro Nogueira",
    email: "pedro@belosport.com.br",
    senha: "1234",
    isAdmin: false
  }
];

function obterUsuarios() {
  let lista = [];
  try {
    lista = JSON.parse(localStorage.getItem(BELOSPORT_USERS_KEY)) || [];
  } catch {
    lista = [];
  }
  let alterou = false;
  CONTAS_PADRAO.forEach(conta => {
    if (!lista.some(u => u.email === conta.email)) {
      lista.unshift(conta);
      alterou = true;
    }
  });
  if (alterou) {
    localStorage.setItem(BELOSPORT_USERS_KEY, JSON.stringify(lista));
  }
  return lista;
}

function salvarUsuarios(lista) {
  localStorage.setItem(BELOSPORT_USERS_KEY, JSON.stringify(lista));
}

function obterUsuarioLogado() {
  try {
    return JSON.parse(localStorage.getItem(BELOSPORT_SESSION_KEY));
  } catch {
    return null;
  }
}

function usuarioEhAdmin() {
  const u = obterUsuarioLogado();
  return Boolean(u && (u.isAdmin === true || u.email === "admin@belosport.com.br"));
}

function iniciarSessao(usuario) {
  const sessao = {
    id: usuario.id,
    nome: usuario.nome,
    email: usuario.email,
    isAdmin: Boolean(usuario.isAdmin || usuario.email === "admin@belosport.com.br")
  };
  localStorage.setItem(BELOSPORT_SESSION_KEY, JSON.stringify(sessao));
  localStorage.setItem("belosportDonoId", usuario.id);
}

function encerrarSessao() {
  localStorage.removeItem(BELOSPORT_SESSION_KEY);
  window.location.href = "index.html";
}

function injetarEstilosBotoesNavbar() {
  if (document.getElementById("belosport-nav-buttons-style")) return;
  const style = document.createElement("style");
  style.id = "belosport-nav-buttons-style";
  style.textContent = `
    .nav-actions {
      display: flex !important;
      align-items: center !important;
      gap: 12px !important;
    }

    .auth-widget {
      display: inline-flex !important;
      align-items: center !important;
      gap: 12px !important;
      margin: 0 !important;
    }

    .btn-entrar-nav {
      background-color: #FFFFFF !important;
      color: #133820 !important;
      border: 2px solid #133820 !important;
      border-radius: 8px !important;
      padding: 0 20px !important;
      height: 44px !important;
      font-family: 'Oswald', sans-serif !important;
      font-weight: 700 !important;
      font-size: 0.92rem !important;
      letter-spacing: 0.6px !important;
      text-transform: uppercase !important;
      text-decoration: none !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      line-height: 1 !important;
      white-space: nowrap !important;
      cursor: pointer !important;
      transition: all 0.2s ease !important;
    }

    .btn-entrar-nav:hover {
      background-color: #F4C430 !important;
      border-color: #F4C430 !important;
      color: #133820 !important;
      transform: translateY(-2px) !important;
    }

    .btn-cadastrar,
    .btn-cadastrar-padrao {
      background-color: #133820 !important;
      color: #FFFFFF !important;
      border: 2px solid #133820 !important;
      border-radius: 8px !important;
      padding: 0 22px !important;
      height: 44px !important;
      font-family: 'Oswald', sans-serif !important;
      font-weight: 700 !important;
      font-size: 0.92rem !important;
      letter-spacing: 0.6px !important;
      text-transform: uppercase !important;
      text-decoration: none !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      line-height: 1 !important;
      white-space: nowrap !important;
      box-shadow: 0 4px 12px rgba(19, 56, 32, 0.14) !important;
      transition: all 0.2s ease !important;
    }

    .btn-cadastrar:hover,
    .btn-cadastrar-padrao:hover {
      background-color: #1D4E2E !important;
      border-color: #1D4E2E !important;
      color: #F4C430 !important;
      transform: translateY(-2px) !important;
    }

    .badge-usuario-nav {
      font-family: 'Oswald', sans-serif !important;
      font-weight: 700 !important;
      font-size: 0.9rem !important;
      color: #133820 !important;
      background-color: #F4C430 !important;
      padding: 0 14px !important;
      height: 44px !important;
      border-radius: 8px !important;
      letter-spacing: 0.5px !important;
      text-transform: uppercase !important;
      display: inline-flex !important;
      align-items: center !important;
      white-space: nowrap !important;
    }
  `;
  document.head.appendChild(style);
}

function atualizarNavbarAuth() {
  injetarEstilosBotoesNavbar();
  obterUsuarios();
  const usuario = obterUsuarioLogado();

  const btnCadastrar = document.querySelector(".btn-cadastrar, .btn-cadastrar-padrao");
  if (!btnCadastrar || !btnCadastrar.parentElement) return;

  const pai = btnCadastrar.parentElement;
  const antigo = pai.querySelector(".auth-widget");
  if (antigo) antigo.remove();

  // Se o botão não estiver dentro de .nav-actions (ex: index.html e páginas de esportes), envolve os dois no mesmo container com gap fixo de 12px
  let grupoBotoes = pai;
  if (!pai.classList.contains("nav-actions")) {
    const wrapper = document.createElement("div");
    wrapper.className = "nav-actions";
    pai.insertBefore(wrapper, btnCadastrar);
    wrapper.appendChild(btnCadastrar);
    grupoBotoes = wrapper;
  }

  const widget = document.createElement("div");
  widget.className = "auth-widget";

  if (usuario) {
    const primeiroNome = usuario.nome.split(" ")[0];
    const tagAdmin = usuario.isAdmin ? " (ADM)" : "";
    widget.innerHTML = `
      <span class="badge-usuario-nav">Olá, ${primeiroNome}${tagAdmin}</span>
      <button type="button" class="btn-entrar-nav btn-sair-nav">Sair</button>
    `;
    widget.querySelector(".btn-sair-nav").addEventListener("click", encerrarSessao);
  } else {
    const arquivoAtual = window.location.pathname.split("/").pop() || "index.html";
    const destinoAtual = encodeURIComponent(arquivoAtual + window.location.search);
    widget.innerHTML = `
      <a href="login.html?redirect=${destinoAtual}" class="btn-entrar-nav">Entrar</a>
    `;
  }

  grupoBotoes.insertBefore(widget, btnCadastrar);
}

document.addEventListener("DOMContentLoaded", atualizarNavbarAuth);