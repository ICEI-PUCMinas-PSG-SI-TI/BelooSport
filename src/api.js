const API_BASE_URL = "http://localhost:3000";
let servidorAtivo = null;

async function verificarJsonServer() {
  if (servidorAtivo !== null) return servidorAtivo;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 800);
    const res = await fetch(`${API_BASE_URL}/equipes`, { signal: controller.signal });
    clearTimeout(timer);
    servidorAtivo = res.ok;
  } catch {
    servidorAtivo = false;
  }
  return servidorAtivo;
}

async function sincronizarComApi(recurso, metodo, dados, id) {
  const online = await verificarJsonServer();
  if (!online) return null;

  const url = id ? `${API_BASE_URL}/${recurso}/${id}` : `${API_BASE_URL}/${recurso}`;
  const opcoes = {
    method: metodo,
    headers: { "Content-Type": "application/json" }
  };
  if (dados && metodo !== "GET" && metodo !== "DELETE") {
    opcoes.body = JSON.stringify(dados);
  }

  try {
    const res = await fetch(url, opcoes);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}