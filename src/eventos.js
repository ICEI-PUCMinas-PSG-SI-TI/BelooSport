document.addEventListener('DOMContentLoaded', () => {
  const eventos = [
    // ==================== 2026 (DEZEMBRO) ====================
    {
      id: 1,
      titulo: "Corrida Apoio Mineiro 2026 — 5km e 10km",
      dia: "13",
      mesCurto: "DEZ",
      mes: "Dezembro",
      ano: "2026",
      horario: "07:30",
      local: "Av. Otacílio Negrão de Lima • Pampulha",
      categoria: "corrida",
      tipo: "pago",
      plataforma: "TBH Esportes",
      destaque: true,
      imagem: "../docs/images/ApoioMineiro.png",
      url: "https://www.tbhesportes.com.br/event/corrida-apoio-2026-13122026"
    },
    {
      id: 2,
      titulo: "Seletiva Flag Football — Locomotiva Flag",
      dia: "19",
      mesCurto: "DEZ",
      mes: "Dezembro",
      ano: "2026",
      horario: "09:00",
      local: "Centro Esportivo Universo • Nova Floresta",
      categoria: "seletiva",
      tipo: "gratuito",
      plataforma: "Instagram",
      destaque: true,
      imagem: "../docs/images/Locomotiva.png",
      url: "https://www.instagram.com/locomotiva.flag/"
    },
    {
      id: 3,
      titulo: "Corrida Bob Esponja de Natal — 2km a 10km",
      dia: "20",
      mesCurto: "DEZ",
      mes: "Dezembro",
      ano: "2026",
      horario: "08:00",
      local: "Praça Nova da Pampulha • Belo Horizonte",
      categoria: "corrida",
      tipo: "pago",
      plataforma: "TBH Esportes",
      destaque: true,
      imagem: "../docs/images/BobEsponja.webp",
      url: "https://www.tbhesportes.com.br/event/corrida-bob-esponja-de-natal-2026-20122026"
    },

    // ==================== 2027 (JANEIRO E FEVEREIRO) ====================
    {
      id: 4,
      titulo: "Seletiva de Futebol Americano — Galo FA",
      dia: "16",
      mesCurto: "JAN",
      mes: "Janeiro",
      ano: "2027",
      horario: "09:30",
      local: "Campo do SESC Venda Nova • Belo Horizonte",
      categoria: "seletiva",
      tipo: "gratuito",
      plataforma: "Instagram",
      destaque: true,
      imagem: "../docs/images/GaloFaSeletiva.jpeg",
      url: "https://www.instagram.com/galofamericano/"
    },
    {
      id: 5,
      titulo: "Park Run BH 2027 — Etapa Verão (5km e 10km)",
      dia: "24",
      mesCurto: "JAN",
      mes: "Janeiro",
      ano: "2027",
      horario: "07:00",
      local: "Parque das Mangabeiras • Serra",
      categoria: "corrida",
      tipo: "pago",
      plataforma: "TBH Esportes",
      destaque: true,
      imagem: "../docs/images/ParkRun.webp",
      url: "https://www.tbhesportes.com.br/event/park-run-2027-24012027"
    },
    {
      id: 6,
      titulo: "6ª Ouro Verde Run — 6km e 12km",
      dia: "31",
      mesCurto: "JAN",
      mes: "Janeiro",
      ano: "2027",
      horario: "08:00",
      local: "Praça Filipe Rodrigues • Lagoa Santa",
      categoria: "corrida",
      tipo: "pago",
      plataforma: "TicketSports",
      destaque: false,
      imagem: "../docs/images/OuroVerde.png",
      url: "https://www.tbhesportes.com.br/event/6-ouro-verde-run-31012027"
    },
    {
      id: 7,
      titulo: "Corrida Mano Down — 3km a 10km",
      dia: "14",
      mesCurto: "FEV",
      mes: "Fevereiro",
      ano: "2027",
      horario: "08:00",
      local: "Praça Nova • Pampulha",
      categoria: "corrida",
      tipo: "pago",
      plataforma: "TBH Esportes",
      destaque: true,
      imagem: "../docs/images/CorridaManoDown.png",
      url: "https://www.tbhesportes.com.br/event/corrida-mano-down-2027-14022027"
    },
    {
      id: 8,
      titulo: "Seletiva Aberta de Rugby — Masculino e Feminino",
      dia: "21",
      mesCurto: "FEV",
      mes: "Fevereiro",
      ano: "2027",
      horario: "09:00",
      local: "Parque Ecológico da Pampulha • Portaria II",
      categoria: "seletiva",
      tipo: "gratuito",
      plataforma: "Instagram",
      destaque: false,
      imagem: "../docs/images/BhRugby2.jpg",
      url: "https://www.instagram.com/bhrugby/"
    }
  ];

  const secaoDestaques = document.getElementById('secao-destaques');
  const carouselTrack = document.getElementById('carousel-track');
  const agendaMensal = document.getElementById('agenda-mensal');
  const pills = document.querySelectorAll('.btn-filtro');
  const selectAno = document.getElementById('select-ano');
  const inputBusca = document.getElementById('input-busca-evento');
  const btnLimparInput = document.getElementById('btn-limpar-input');
  const estadoVazio = document.getElementById('estado-vazio');
  const mensagemVazio = document.getElementById('mensagem-vazio');
  const btnRestaurarVazio = document.getElementById('btn-restaurar-vazio');
  const btnMobileMenu = document.getElementById('btn-mobile-menu');
  const mobileMenu = document.getElementById('mobile-menu');

  let filtroAtivo = 'todos';
  let anoAtivo = '2026';
  let termoBusca = '';

  const linkIcon = `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
      <polyline points="15 3 21 3 21 9"></polyline>
      <line x1="10" y1="14" x2="21" y2="3"></line>
    </svg>
  `;

  function normalizarTexto(texto) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function filtrarBase(considerarAno) {
    const termoNorm = normalizarTexto(termoBusca);

    return eventos.filter(ev => {
      const matchTipo = filtroAtivo === 'todos' || ev.tipo === filtroAtivo || ev.categoria === filtroAtivo;
      const matchAno = !considerarAno || ev.ano === anoAtivo;
      const textoCompleto = normalizarTexto(`${ev.titulo} ${ev.local} ${ev.mes} ${ev.ano} ${ev.plataforma}`);
      const matchTexto = !termoNorm || textoCompleto.includes(termoNorm);
      return matchTipo && matchAno && matchTexto;
    });
  }

  function renderDestaques() {
    // Destaques mostram eventos de TODOS os anos (2026 e 2027), respeitando categoria e busca
    const destaques = filtrarBase(false).filter(e => e.destaque);

    if (destaques.length === 0) {
      secaoDestaques.style.display = 'none';
      return;
    }

    secaoDestaques.style.display = 'block';
    carouselTrack.scrollTo({ left: 0, behavior: 'auto' });

    carouselTrack.innerHTML = destaques.map(ev => `
      <article class="featured-card">
        <div class="featured-img-wrap">
          <img src="${ev.imagem}" alt="${ev.titulo}">
          <span class="date-chip">${ev.dia} ${ev.mesCurto} • ${ev.ano}</span>
          <span class="price-chip ${ev.tipo === 'gratuito' ? 'price-free' : 'price-paid'}">
            ${ev.tipo === 'gratuito' ? 'Gratuito' : 'Pago'}
          </span>
        </div>
        <div class="featured-body">
          <span class="featured-sport">Via ${ev.plataforma} • ${ev.horario}</span>
          <h3 class="featured-title">${ev.titulo}</h3>
          <p class="featured-meta">${ev.local}</p>
          <a href="${ev.url}" target="_blank" rel="noopener noreferrer" class="btn-inscrever">
            INSCREVA-SE ${linkIcon}
          </a>
        </div>
      </article>
    `).join('');
  }

  function renderAgenda() {
    renderDestaques();

    // A agenda mensal respeita o seletor de ano (2026 ou 2027)
    const filtrados = filtrarBase(true);

    if (filtrados.length === 0) {
      agendaMensal.innerHTML = '';
      estadoVazio.classList.add('visible');
      const termoExibido = termoBusca.trim() || `${filtroAtivo.toUpperCase()} (${anoAtivo})`;
      mensagemVazio.textContent = `Não encontramos eventos cadastrados para "${termoExibido}".`;
      return;
    }

    estadoVazio.classList.remove('visible');

    const grupos = [
      { mes: 'Dezembro', ano: '2026' },
      { mes: 'Janeiro', ano: '2027' },
      { mes: 'Fevereiro', ano: '2027' }
    ];

    let html = '';

    grupos.forEach(grupo => {
      const doMes = filtrados.filter(e => e.mes === grupo.mes && e.ano === grupo.ano);
      if (doMes.length > 0) {
        html += `
          <div class="month-group">
            <div class="month-header">
              <h3 class="month-title">${grupo.mes}</h3>
              <span class="month-year-tag">${grupo.ano}</span>
            </div>
            <div class="event-list">
              ${doMes.map(ev => `
                <div class="event-row">
                  <div class="event-row-left">
                    <div class="event-thumb-wrap">
                      <img src="${ev.imagem}" alt="${ev.titulo}">
                      <span class="thumb-date-badge">${ev.dia} ${ev.mesCurto}</span>
                    </div>
                    <div class="event-info">
                      <div class="event-badges">
                        <span class="badge-tag ${ev.tipo === 'gratuito' ? 'badge-free' : 'badge-paid'}">
                          ${ev.tipo === 'gratuito' ? 'Gratuito' : 'Pago'}
                        </span>
                        <span class="badge-platform">Inscrição via ${ev.plataforma}</span>
                      </div>
                      <h4 class="event-row-title">${ev.titulo}</h4>
                      <p class="event-row-sub">${ev.horario} • ${ev.local}</p>
                    </div>
                  </div>
                  <div class="event-row-action">
                    <a href="${ev.url}" target="_blank" rel="noopener noreferrer" class="btn-inscrever">
                      INSCREVA-SE ${linkIcon}
                    </a>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }
    });

    agendaMensal.innerHTML = html;
  }

  document.getElementById('arrow-left').addEventListener('click', () => {
    carouselTrack.scrollBy({ left: -365, behavior: 'smooth' });
  });

  document.getElementById('arrow-right').addEventListener('click', () => {
    carouselTrack.scrollBy({ left: 365, behavior: 'smooth' });
  });

  pills.forEach(p => {
    p.addEventListener('click', () => {
      pills.forEach(b => b.classList.remove('active'));
      p.classList.add('active');
      filtroAtivo = p.dataset.filtro;
      renderAgenda();
    });
  });

  selectAno.addEventListener('change', (e) => {
    anoAtivo = e.target.value;
    renderAgenda();
  });

  inputBusca.addEventListener('input', (e) => {
    termoBusca = e.target.value;
    btnLimparInput.classList.toggle('visible', termoBusca.length > 0);
    renderAgenda();
  });

  btnLimparInput.addEventListener('click', () => {
    termoBusca = '';
    inputBusca.value = '';
    btnLimparInput.classList.remove('visible');
    inputBusca.focus();
    renderAgenda();
  });

  btnRestaurarVazio.addEventListener('click', () => {
    filtroAtivo = 'todos';
    termoBusca = '';
    inputBusca.value = '';
    btnLimparInput.classList.remove('visible');
    pills.forEach(b => b.classList.toggle('active', b.dataset.filtro === 'todos'));
    renderAgenda();
  });

  btnMobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  renderAgenda();
});