document.addEventListener('DOMContentLoaded', () => {
  const containerMapa = document.getElementById('mapa');
  if (!containerMapa) return;

  const locaisEsportivos = [
    // FLAG FOOTBALL
    {
      categoria: "flag",
      nome: "Locomotiva Flag — Centro Esportivo Universo",
      esporte: "Flag Football",
      pagina: "flagfootball.html",
      lat: -19.8926902,
      lng: -43.9342400,
      descricao: "Rua Botucatu, 207 - Nova Floresta / Renascença, Belo Horizonte"
    },
    {
      categoria: "flag",
      nome: "BH Wolves — CTE UFMG",
      esporte: "Flag Football",
      pagina: "flagfootball.html",
      lat: -19.8685165,
      lng: -43.9759167,
      descricao: "Av. Alfredo Camarate, 617 - São Luiz (Pampulha), Belo Horizonte"
    },

    // FUTEBOL AMERICANO
    {
      categoria: "futebol-americano",
      nome: "Locomotiva FA — Centro Esportivo Universo",
      esporte: "Futebol Americano",
      pagina: "fa.html",
      lat: -19.8926902,
      lng: -43.9346000,
      descricao: "Rua Botucatu, 207 - Nova Floresta / Renascença, Belo Horizonte"
    },
    {
      categoria: "futebol-americano",
      nome: "Cruzeiro FA — Campo do Cruz Azul",
      esporte: "Futebol Americano",
      pagina: "fa.html",
      lat: -19.9358333,
      lng: -44.0561111,
      descricao: "Eldorado / Novo Eldorado, Contagem - MG"
    },
    {
      categoria: "futebol-americano",
      nome: "Galo FA — Vila Olímpica",
      esporte: "Futebol Americano",
      pagina: "fa.html",
      lat: -19.8276180,
      lng: -43.9541490,
      descricao: "Av. Pedro I, 2676 - São João Batista, Belo Horizonte"
    },

    // RUGBY
    {
      categoria: "rugby",
      nome: "Belo Horizonte Rugby Clube — Parque Ecológico da Pampulha ",
      esporte: "Rugby",
      pagina: "rugby.html",
      lat: -19.8528040,
      lng: -43.9950000,
      descricao: "Av. Otacílio Negrão de Lima, 7111 - Pampulha, Belo Horizonte - MG"
    },

    // ESCALADA
    {
      categoria: "escalada",
      nome: "ROKAZ Escalada",
      esporte: "Escalada",
      pagina: "escalada.html",
      lat: -19.9389100,
      lng: -43.9325200,
      descricao: "R. Antônio de Albuquerque, 189 - Funcionários, Belo Horizonte"
    },
    {
      categoria: "escalada",
      nome: "Das Pedras — Escalada em BH",
      esporte: "Escalada",
      pagina: "escalada.html",
      lat: -19.9451618,
      lng: -43.9423593,
      descricao: "R. Cristina, 1318 - Santo Antônio, Belo Horizonte"
    },
    {
      categoria: "escalada",
      nome: "Up Escalada",
      esporte: "Escalada",
      pagina: "escalada.html",
      lat: -19.9778428,
      lng: -43.9737845,
      descricao: "Av. Deputado Cristovam Chiaradia, 155 - Buritis, Belo Horizonte"
    },

    // ESGRIMA
    {
      categoria: "esgrima",
      nome: "Porta di Ferro Esgrima Histórica",
      esporte: "Esgrima",
      pagina: "esgrima.html",
      lat: -19.8558000,
      lng: -43.9332000,
      descricao: "Av. Sebastião de Brito, 255 - Dona Clara, Belo Horizonte"
    },
    {
      categoria: "esgrima",
      nome: "Esgrima Rapier",
      esporte: "Esgrima",
      pagina: "esgrima.html",
      lat: -19.9454000,
      lng: -43.9325300,
      descricao: "Rua Passa Tempo, 562/301 - Carmo, Belo Horizonte"
    },
    {
      categoria: "esgrima",
      nome: "Romão Gomes Esgrima (Círculo Militar de BH)",
      esporte: "Esgrima",
      pagina: "esgrima.html",
      lat: -19.9369278,
      lng: -43.9538854,
      descricao: "Av. Raja Gabáglia, 350 - Gutierrez, Belo Horizonte"
    },

    // ULTIMATE FRISBEE
    {
      categoria: "frisbee",
      nome: "Uai Guarás Frisbee — Parque Ecológico da Pampulha",
      esporte: "Ultimate Frisbee",
      pagina: "frisbee.html",
      lat: -19.8528040,
      lng: -43.9950000,
      descricao: "Parque Ecológico da Pampulha - Portaria II, Belo Horizonte"
    },

    // GOLF
    {
      categoria: "golf",
      nome: "Morro do Chapéu Golfe Clube",
      esporte: "Golf",
      pagina: "golf.html",
      lat: -20.1195000,
      lng: -43.9582000,
      descricao: "Condomínio Morro do Chapéu - Nova Lima / Região Metropolitana de BH"
    },

    // YOGA
    {
      categoria: "yoga",
      nome: "CJARDIN | Yoga e Bem Estar",
      esporte: "Yoga",
      pagina: "yoga.html",
      lat: -19.8398500,
      lng: -43.9721000,
      descricao: "Av. Guarapari, 319 - Santa Amélia, Belo Horizonte"
    },
    {
      categoria: "yoga",
      nome: "Flow — Yoga e Movimento",
      esporte: "Yoga",
      pagina: "yoga.html",
      lat: -19.9832000,
      lng: -43.9465000,
      descricao: "Alameda Oscar Niemeyer, 1369A - Vila da Serra, Nova Lima"
    },
    {
      categoria: "yoga",
      nome: "Yoga BH Studio",
      esporte: "Yoga",
      pagina: "yoga.html",
      lat: -19.9234000,
      lng: -43.9589000,
      descricao: "Rua Turmalina, 242 - Prado, Belo Horizonte"
    },
    {
      categoria: "yoga",
      nome: "Casa Sagarana",
      esporte: "Yoga",
      pagina: "yoga.html",
      lat: -19.9462000,
      lng: -43.9368000,
      descricao: "Rua Sagarana, 43 - São Pedro, Belo Horizonte"
    },

    {
      categoria: "tiro-com-arco",
      nome: "Instituto Exacto Archery",
      esporte: "Tiro com Arco",
      lat: -19.8455000,
      lng: -43.9612000,
      descricao: "R. Gumercindo Couto e Silva, 195 - Itapoã, Belo Horizonte - MG"
    },
    {
      categoria: "tiro-com-arco",
      nome: "AMARA Tiro com Arco",
      esporte: "Tiro com Arco",
      lat: -19.8927000,
      lng: -43.9344000,
      descricao: "Rua Botucatu, 207 - Nova Floresta, Belo Horizonte - MG"
    },
    {
      categoria: "tiro-com-arco",
      nome: "Federação Mineira de Arco e Flecha",
      esporte: "Tiro com Arco",
      lat: -19.9085000,
      lng: -43.9648000,
      descricao: "Rua Francisco de Paula Ferreira - Belo Horizonte - MG"
    }

  ];

  const camadaMapa = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19
  });

  const camadaSatelite = L.layerGroup([
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles &copy; Esri',
      maxZoom: 19
    }),
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
      maxZoom: 19
    })
  ]);

  const mapa = L.map('mapa', {
    center: [-19.9167, -43.9345],
    zoom: 12,
    layers: [camadaMapa]
  });

  L.control.layers({
    "Mapa Detalhado": camadaMapa,
    "Satélite": camadaSatelite
  }).addTo(mapa);

  const camadaMarcadores = L.layerGroup().addTo(mapa);
  const listaLateral = document.getElementById('lista-locais-mapa');
  const contadorLocais = document.getElementById('contador-locais');
  const inputBuscaMapa = document.getElementById('input-busca-mapa');

  let categoriaAtiva = containerMapa.dataset.esporte || 'todos';
  let termoBusca = '';

  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  }

  function renderizarMarcadores() {
    camadaMarcadores.clearLayers();
    if (listaLateral) listaLateral.innerHTML = '';

    const termoNorm = normalizar(termoBusca);

    const listaFiltrada = locaisEsportivos.filter(local => {
      const bateCat = !categoriaAtiva || categoriaAtiva === 'todos' || local.categoria === categoriaAtiva;
      const bateBusca = !termoNorm || normalizar(`${local.nome} ${local.esporte} ${local.descricao}`).includes(termoNorm);
      return bateCat && bateBusca;
    });

    if (contadorLocais) {
      contadorLocais.textContent = `${listaFiltrada.length} ${listaFiltrada.length === 1 ? 'local' : 'locais'}`;
    }

    const marcadores = [];

    listaFiltrada.forEach(local => {
      const marker = L.marker([local.lat, local.lng])
        .addTo(camadaMarcadores)
        .bindPopup(`
          <div style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; min-width: 210px;">
            <span style="display:inline-block; background:#F4C430; color:#133820; font-weight:700; font-size:11px; padding:2px 8px; border-radius:4px; text-transform:uppercase; margin-bottom:6px;">${local.esporte}</span>
            <h3 style="margin: 0 0 4px; color: #133820; font-size: 14px; font-weight: 700;">${local.nome}</h3>
            <p style="margin: 0 0 8px; font-size: 12px; color: #52525B;">${local.descricao}</p>
            <a href="${local.pagina}" style="font-size: 12px; font-weight: 700; color: #133820; text-decoration: underline;">Ver modalidade →</a>
          </div>
        `);

      marker.on('click', () => {
        mapa.flyTo(marker.getLatLng(), 16, { duration: 0.8 });
      });

      marcadores.push(marker);

      if (listaLateral) {
        const card = document.createElement('div');
        card.className = 'local-item';
        card.innerHTML = `
          <span class="local-tag">${local.esporte}</span>
          <h3>${local.nome}</h3>
          <p>${local.descricao}</p>
        `;
        card.addEventListener('click', () => {
          document.querySelectorAll('.local-item').forEach(el => el.classList.remove('selecionado'));
          card.classList.add('selecionado');
          mapa.flyTo(marker.getLatLng(), 16, { duration: 0.8 });
          marker.openPopup();
        });
        listaLateral.appendChild(card);
      }
    });

    if (marcadores.length === 1) {
      mapa.setView(marcadores[0].getLatLng(), 16);
      marcadores[0].openPopup();
    } else if (marcadores.length > 1) {
      const grupo = new L.featureGroup(marcadores);
      mapa.fitBounds(grupo.getBounds().pad(0.18));
    }
  }

  renderizarMarcadores();

  const botoesFiltro = document.querySelectorAll('.btn-filtro-mapa');
  botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
      botoesFiltro.forEach(b => b.classList.remove('ativo'));
      botao.classList.add('ativo');
      categoriaAtiva = botao.dataset.categoria;
      renderizarMarcadores();
    });
  });

  if (inputBuscaMapa) {
    inputBuscaMapa.addEventListener('input', (e) => {
      termoBusca = e.target.value;
      renderizarMarcadores();
    });
  }

  const btnMobileMenu = document.getElementById('btn-mobile-menu');
  const mobileMenu = document.getElementById('mobile-menu');
  if (btnMobileMenu && mobileMenu) {
    btnMobileMenu.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }
});