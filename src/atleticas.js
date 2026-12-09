document.addEventListener('DOMContentLoaded', () => {
  const atleticas = [
    // ==================== PUC MINAS (13) ====================
    {
      id: 1,
      nome: "AAD",
      sigla: "AAD",
      faculdade: "PUC Minas",
      cursos: "Direito",
      instagram: "@aadpucminas",
      url: "https://www.instagram.com/aadpucminas/",
      imagem: "../docs/images/DireitoPuc.jpg",
      banner: "linear-gradient(120deg, #18181B 0%, #3F3F46 100%)",
      bg: "#18181B",
      fg: "#F4C430"
    },
    {
      id: 2,
      nome: "Touros",
      sigla: "TOUROS",
      faculdade: "PUC Minas",
      cursos: "Educação Física (AAAEFB)",
      instagram: "@tourospuc",
      url: "https://www.instagram.com/tourospuc/",
      imagem: null,
      banner: "linear-gradient(120deg, #7F1D1D 0%, #B91C1C 100%)",
      bg: "#7F1D1D",
      fg: "#FDE047"
    },
    {
      id: 3,
      nome: "Atlética de Medicina",
      sigla: "MED",
      faculdade: "PUC Minas",
      cursos: "Medicina",
      instagram: "@atleticamedpucminas",
      url: "https://www.instagram.com/atleticamedpucminas/",
      imagem: null,
      banner: "linear-gradient(120deg, #14532D 0%, #C2410C 100%)",
      bg: "#14532D",
      fg: "#FB923C"
    },
    {
      id: 4,
      nome: "Vikings",
      sigla: "VIKINGS",
      faculdade: "PUC Minas",
      cursos: "Ciências Gerenciais (Administração, Ciências Contábeis, Economia)",
      instagram: "@vikings.puc",
      url: "https://www.instagram.com/vikings.puc/",
      imagem: null,
      banner: "linear-gradient(120deg, #1E293B 0%, #EA580C 100%)",
      bg: "#1E293B",
      fg: "#FB923C"
    },
    {
      id: 5,
      nome: "AAAE",
      sigla: "AAAE",
      faculdade: "PUC Minas",
      cursos: "Engenharias e Arquitetura e Urbanismo",
      instagram: "@aaaepucminas",
      url: "https://www.instagram.com/aaaepucminas/",
      imagem: "../docs/images/AAAEPuc.jpg",
      banner: "linear-gradient(120deg, #7F1D1D 0%, #18181B 100%)",
      bg: "#991B1B",
      fg: "#FFFFFF"
    },
    {
      id: 6,
      nome: "AJAC",
      sigla: "AJAC",
      faculdade: "PUC Minas",
      cursos: "Comunicação Social, Publicidade e Propaganda, Jornalismo e Artes",
      instagram: "@goajac",
      url: "https://www.instagram.com/goajac/",
      imagem: "../docs/images/AJACPuc.png",
      banner: "linear-gradient(120deg, #C2410C 0%, #EA580C 100%)",
      bg: "#C2410C",
      fg: "#FFFFFF"
    },
    {
      id: 7,
      nome: "Pinguins",
      sigla: "ICEI",
      faculdade: "PUC Minas",
      cursos: "Tecnologia da Informação e Exatas (ADS, Ciência da Computação, Eng. de Software, SI)",
      instagram: "@pinguinspuc",
      url: "https://www.instagram.com/pinguinspuc/",
      imagem: "../docs/images/PinguinsPUC.jpg",
      banner: "linear-gradient(120deg, #0F172A 0%, #0284C7 100%)",
      bg: "#0F172A",
      fg: "#38BDF8"
    },
    {
      id: 8,
      nome: "Atlética Alfa",
      sigla: "ALFA",
      faculdade: "PUC Minas",
      cursos: "Psicologia (AAPSI)",
      instagram: "@aapsipuc",
      url: "https://www.instagram.com/aapsipuc/",
      imagem: "../docs/images/ALFAPuc.jpg",
      banner: "linear-gradient(120deg, #581C87 0%, #7E22CE 100%)",
      bg: "#581C87",
      fg: "#FACC15"
    },
    {
      id: 9,
      nome: "Manada",
      sigla: "AAO",
      faculdade: "PUC Minas",
      cursos: "Odontologia",
      instagram: "@aaopucmg",
      url: "https://www.instagram.com/aaopucmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #374151 0%, #6B7280 100%)",
      bg: "#374151",
      fg: "#F3F4F6"
    },
    {
      id: 10,
      nome: "Vikings AARI",
      sigla: "AARI",
      faculdade: "PUC Minas",
      cursos: "Relações Internacionais, Ciências Sociais e Serviço Social",
      instagram: "@vikingsaari",
      url: "https://www.instagram.com/vikingsaari/",
      imagem: "../docs/images/VikingsAARI.jpg",
      banner: "linear-gradient(120deg, #1E3A8A 0%, #A16207 100%)",
      bg: "#4C1D95",
      fg: "#FDE047"
    },
    {
      id: 11,
      nome: "Ursal",
      sigla: "ICH",
      faculdade: "PUC Minas",
      cursos: "Instituto de Ciências Humanas (História, Geografia, Letras, Pedagogia, Filosofia)",
      instagram: "@ich.atletica",
      url: "https://www.instagram.com/ich.atletica/",
      imagem: "../docs/images/UrsalPuc.jpg",
      banner: "linear-gradient(120deg, #7F1D1D 0%, #27272A 100%)",
      bg: "#78350F",
      fg: "#FEF3C7"
    },
    {
      id: 12,
      nome: "Raptors",
      sigla: "RAPTORS",
      faculdade: "PUC Minas",
      cursos: "Farmácia, Fonoaudiologia, Nutrição, Ciências Biológicas e Enfermagem",
      instagram: "@raptorspuc",
      url: "https://www.instagram.com/raptorspuc/",
      imagem: "../docs/images/RaptorsPuc.jpg",
      banner: "linear-gradient(120deg, #18181B 0%, #1D4ED8 100%)",
      bg: "#1E3A8A",
      fg: "#93C5FD"
    },
    {
      id: 13,
      nome: "Tigrão",
      sigla: "AAMV",
      faculdade: "PUC Minas",
      cursos: "Medicina Veterinária",
      instagram: "@aamvpucminas",
      url: "https://www.instagram.com/aamvpucminas/",
      imagem: "../docs/images/TigrãoPuc.jpg",
      banner: "linear-gradient(120deg, #312E81 0%, #0F172A 100%)",
      bg: "#115E59",
      fg: "#F0FDFA"
    },

    // ==================== UFMG (14) ====================
    {
      id: 14,
      nome: "Hércules",
      sigla: "EEFFTO",
      faculdade: "UFMG",
      cursos: "Escola de Educação Física, Fisioterapia e Terapia Ocupacional",
      instagram: "@eeffto_hercules",
      url: "https://www.instagram.com/eeffto_hercules/",
      imagem: null,
      banner: "linear-gradient(120deg, #14532D 0%, #15803D 100%)",
      bg: "#14532D",
      fg: "#FACC15"
    },
    {
      id: 15,
      nome: "Hermes",
      sigla: "FACE",
      faculdade: "UFMG",
      cursos: "Faculdade de Ciências Econômicas (Administração, Ciências Contábeis, Economia)",
      instagram: "@atleticaface",
      url: "https://www.instagram.com/atleticaface/",
      imagem: null,
      banner: "linear-gradient(120deg, #1E3A8A 0%, #1D4ED8 100%)",
      bg: "#1E3A8A",
      fg: "#FDE047"
    },
    {
      id: 16,
      nome: "Atlética de Direito",
      sigla: "AAAFD",
      faculdade: "UFMG",
      cursos: "Faculdade de Direito",
      instagram: "@aaafdufmg",
      url: "https://www.instagram.com/aaafdufmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #7F1D1D 0%, #991B1B 100%)",
      bg: "#7F1D1D",
      fg: "#FFFFFF"
    },
    {
      id: 17,
      nome: "Atena",
      sigla: "ICEx",
      faculdade: "UFMG",
      cursos: "TI e Exatas (Ciência da Computação, Sistemas de Informação, Matemática, Estatística)",
      instagram: "@atenaicex",
      url: "https://www.instagram.com/atenaicex/",
      imagem: "../docs/images/AtenaUFMG.png",
      banner: "linear-gradient(120deg, #18181B 0%, #991B1B 100%)",
      bg: "#0F172A",
      fg: "#38BDF8"
    },
    {
      id: 18,
      nome: "Taurus",
      sigla: "TAURUS",
      faculdade: "UFMG",
      cursos: "Medicina Veterinária e Aquicultura",
      instagram: "@atleticataurus_ufmg",
      url: "https://www.instagram.com/atleticataurus_ufmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #3F6212 0%, #4D7C0F 100%)",
      bg: "#3F6212",
      fg: "#FEF08A"
    },
    {
      id: 19,
      nome: "Fênix",
      sigla: "AAAS",
      faculdade: "UFMG",
      cursos: "Enfermagem, Fonoaudiologia, Gestão de Serviços de Saúde, Nutrição e Radiologia",
      instagram: "@aaasufmg",
      url: "https://www.instagram.com/aaasufmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #9A3412 0%, #C2410C 100%)",
      bg: "#9A3412",
      fg: "#FED7AA"
    },
    {
      id: 20,
      nome: "Profeta",
      sigla: "EAD",
      faculdade: "UFMG",
      cursos: "Escola de Arquitetura e Design",
      instagram: "@profeta.ufmg",
      url: "https://www.instagram.com/profeta.ufmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #18181B 0%, #52525B 100%)",
      bg: "#18181B",
      fg: "#E4E4E7"
    },
    {
      id: 21,
      nome: "Grifo",
      sigla: "GRIFO",
      faculdade: "UFMG",
      cursos: "Escola de Engenharia (Todas as Engenharias)",
      instagram: "@grifo_ufmg",
      url: "https://www.instagram.com/grifo_ufmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #991B1B 0%, #450A0A 100%)",
      bg: "#991B1B",
      fg: "#FACC15"
    },
    {
      id: 22,
      nome: "Medusa",
      sigla: "FAFAR",
      faculdade: "UFMG",
      cursos: "Farmácia e Biomedicina",
      instagram: "@medusa_ufmg",
      url: "https://www.instagram.com/medusa_ufmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #4C1D95 0%, #6D28D9 100%)",
      bg: "#4C1D95",
      fg: "#DDD6FE"
    },
    {
      id: 23,
      nome: "AAFAFICH",
      sigla: "FAFICH",
      faculdade: "UFMG",
      cursos: "Faculdade de Filosofia e Ciências Humanas (História, Psicologia, Ciências Sociais, Comunicação)",
      instagram: "@aafafich",
      url: "https://www.instagram.com/aafafich/",
      imagem: "../docs/images/AAFAFICHUFMG.webp",
      banner: "linear-gradient(120deg, #581C87 0%, #CA8A04 100%)",
      bg: "#78350F",
      fg: "#FDE68A"
    },
    {
      id: 24,
      nome: "Basilisco",
      sigla: "AAFO",
      faculdade: "UFMG",
      cursos: "Faculdade de Odontologia",
      instagram: "@aafoufmg",
      url: "https://www.instagram.com/aafoufmg/",
      imagem: "../docs/images/AAFOUFMG.jpg",
      banner: "linear-gradient(120deg, #065F46 0%, #78350F 100%)",
      bg: "#065F46",
      fg: "#A7F3D0"
    },
    {
      id: 25,
      nome: "AALEB",
      sigla: "AALEB",
      faculdade: "UFMG",
      cursos: "Faculdade de Letras, Ciência da Informação, Escola de Belas Artes e Escola de Música",
      instagram: "@ufmg.aaleb",
      url: "https://www.instagram.com/ufmg.aaleb/",
      imagem: "../docs/images/AALEBUFMG.jpg",
      banner: "linear-gradient(120deg, #18181B 0%, #B45309 100%)",
      bg: "#831843",
      fg: "#FBCFE8"
    },
    {
      id: 26,
      nome: "Guará",
      sigla: "ICB",
      faculdade: "UFMG",
      cursos: "Instituto de Ciências Biológicas (Ciências Biológicas)",
      instagram: "@aaucbufmg",
      url: "https://www.instagram.com/aaucbufmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #B45309 0%, #D97706 100%)",
      bg: "#B45309",
      fg: "#FEF3C7"
    },
    {
      id: 27,
      nome: "Conclave",
      sigla: "MED",
      faculdade: "UFMG",
      cursos: "Faculdade de Medicina",
      instagram: "@conclaveufmg",
      url: "https://www.instagram.com/conclaveufmg/",
      imagem: "../docs/images/ConclaveUFMG.jpg",
      banner: "linear-gradient(120deg, #991B1B 0%, #DC2626 100%)",
      bg: "#064E3B",
      fg: "#F4C430"
    },

    // ==================== UNIBH (9) ====================
    {
      id: 28,
      nome: "Atlética Megalodonto",
      sigla: "AAAO",
      faculdade: "UniBH",
      cursos: "Odontologia",
      instagram: "@atleticamegalodonto.unibh",
      url: "https://www.instagram.com/atleticamegalodonto.unibh/",
      imagem: null,
      banner: "linear-gradient(120deg, #0F172A 0%, #4D7C0F 100%)",
      bg: "#0F172A",
      fg: "#A3E635"
    },
    {
      id: 29,
      nome: "Monstros ACeD",
      sigla: "ACED",
      faculdade: "UniBH",
      cursos: "Comunicação Social e Design",
      instagram: "@acedunibh",
      url: "https://www.instagram.com/acedunibh/",
      imagem: null,
      banner: "linear-gradient(120deg, #312E81 0%, #0369A1 100%)",
      bg: "#312E81",
      fg: "#7DD3FC"
    },
    {
      id: 30,
      nome: "Atlética Fênix",
      sigla: "FÊNIX",
      faculdade: "UniBH",
      cursos: "Direito",
      instagram: "@fenix.unibh",
      url: "https://www.instagram.com/fenix.unibh/",
      imagem: null,
      banner: "linear-gradient(120deg, #581C87 0%, #3B0764 100%)",
      bg: "#581C87",
      fg: "#F3F4F6"
    },
    {
      id: 31,
      nome: "Atlética Alcateia",
      sigla: "ALCATEIA",
      faculdade: "UniBH",
      cursos: "Medicina Veterinária e Agronomia",
      instagram: "@alcateiaunibh",
      url: "https://www.instagram.com/alcateiaunibh/",
      imagem: "../docs/images/AlcateiaUNIBH.jpg",
      banner: "linear-gradient(120deg, #7F1D1D 0%, #18181B 100%)",
      bg: "#7F1D1D",
      fg: "#F3F4F6"
    },
    {
      id: 32,
      nome: "Atlética Medusa",
      sigla: "MEDUSA",
      faculdade: "UniBH",
      cursos: "Fisioterapia, Educação Física, Nutrição, Enfermagem e Fonoaudiologia",
      instagram: "@medusa.unibh",
      url: "https://www.instagram.com/medusa.unibh/",
      imagem: null,
      banner: "linear-gradient(120deg, #3B0764 0%, #15803D 100%)",
      bg: "#3B0764",
      fg: "#4ADE80"
    },
    {
      id: 33,
      nome: "Atlética Esparta",
      sigla: "ESPARTA",
      faculdade: "UniBH",
      cursos: "Exatas, Arquitetura, Biomedicina e Tecnologia (TI)",
      instagram: "@espartaunibh",
      url: "https://www.instagram.com/espartaunibh/",
      imagem: null,
      banner: "linear-gradient(120deg, #18181B 0%, #991B1B 100%)",
      bg: "#18181B",
      fg: "#FACC15"
    },
    {
      id: 34,
      nome: "Atlética Soberana",
      sigla: "AARI",
      faculdade: "UniBH",
      cursos: "Relações Internacionais",
      instagram: "@soberana.unibh",
      url: "https://www.instagram.com/soberana.unibh/",
      imagem: null,
      banner: "linear-gradient(120deg, #09090B 0%, #0369A1 100%)",
      bg: "#09090B",
      fg: "#38BDF8"
    },
    {
      id: 35,
      nome: "Atlética Electra",
      sigla: "ELECTRA",
      faculdade: "UniBH",
      cursos: "Psicologia (AAAEPU)",
      instagram: "@atleticaelectra",
      url: "https://www.instagram.com/atleticaelectra/",
      imagem: null,
      banner: "linear-gradient(120deg, #1E3A8A 0%, #B45309 100%)",
      bg: "#1E3A8A",
      fg: "#F59E0B"
    },
    {
      id: 36,
      nome: "Atlética de Medicina",
      sigla: "AAAMU",
      faculdade: "UniBH",
      cursos: "Medicina",
      instagram: "@atletica.medicinaunibh",
      url: "https://www.instagram.com/atletica.medicinaunibh/",
      imagem: null,
      banner: "linear-gradient(120deg, #EA580C 0%, #18181B 100%)",
      bg: "#EA580C",
      fg: "#18181B"
    },

    // ==================== FAMINAS-BH (5) ====================
    {
      id: 37,
      nome: "A.A.A. FAMED",
      sigla: "FAMED",
      faculdade: "FAMINAS-BH",
      cursos: "Medicina",
      instagram: "@atleticafamedbh",
      url: "https://www.instagram.com/atleticafamedbh/",
      imagem: null,
      banner: "linear-gradient(120deg, #0C4A6E 0%, #1E3A8A 100%)",
      bg: "#0C4A6E",
      fg: "#E0F2FE"
    },
    {
      id: 38,
      nome: "Direito Vegas",
      sigla: "AAADV",
      faculdade: "FAMINAS-BH",
      cursos: "Direito",
      instagram: "@atleticadireitofaminas",
      url: "https://www.instagram.com/atleticadireitofaminas/",
      imagem: null,
      banner: "linear-gradient(120deg, #7F1D1D 0%, #18181B 100%)",
      bg: "#7F1D1D",
      fg: "#FACC15"
    },
    {
      id: 39,
      nome: "Extratores",
      sigla: "AAAO",
      faculdade: "FAMINAS-BH",
      cursos: "Odontologia",
      instagram: "@atleticaodontofaminasbh",
      url: "https://www.instagram.com/atleticaodontofaminasbh/",
      imagem: null,
      banner: "linear-gradient(120deg, #18181B 0%, #991B1B 100%)",
      bg: "#18181B",
      fg: "#F87171"
    },
    {
      id: 40,
      nome: "Coelhão",
      sigla: "BIOMED",
      faculdade: "FAMINAS-BH",
      cursos: "Biomedicina",
      instagram: "@atleticafabiomedbh",
      url: "https://www.instagram.com/atleticafabiomedbh/",
      imagem: "../docs/images/CoelhãoFaminas.jpg",
      banner: "linear-gradient(120deg, #6B21A8 0%, #0284C7 100%)",
      bg: "#6B21A8",
      fg: "#38BDF8"
    },
    {
      id: 41,
      nome: "Atlética Kinetikos",
      sigla: "AKFF",
      faculdade: "FAMINAS-BH",
      cursos: "Fisioterapia",
      instagram: "@atleticakinetikos",
      url: "https://www.instagram.com/atleticakinetikos/",
      imagem: null,
      banner: "linear-gradient(120deg, #14532D 0%, #166534 100%)",
      bg: "#14532D",
      fg: "#FACC15"
    },

    // ==================== CIÊNCIAS MÉDICAS (2) ====================
    {
      id: 42,
      nome: "A.A.A.F. Ciências Médicas",
      sigla: "AAAF",
      faculdade: "Ciências Médicas",
      cursos: "Fisioterapia (FCMMG)",
      instagram: "@atleticafisiocmmg",
      url: "https://www.instagram.com/atleticafisiocmmg/",
      imagem: null,
      banner: "linear-gradient(120deg, #14532D 0%, #15803D 100%)",
      bg: "#14532D",
      fg: "#FACC15"
    },
    {
      id: 43,
      nome: "AAALM Ciências Médicas",
      sigla: "AAALM",
      faculdade: "Ciências Médicas",
      cursos: "Medicina — Associação Atlética Acadêmica Lucas Machado (FCMMG)",
      instagram: "@atleticacienciasmedicas",
      url: "https://www.instagram.com/atleticacienciasmedicas/",
      imagem: null,
      banner: "linear-gradient(120deg, #166534 0%, #133820 100%)",
      bg: "#166534",
      fg: "#FFFFFF"
    },

    // ==================== IBMEC (1) ====================
    {
      id: 44,
      nome: "Atlética IBMEC BH",
      sigla: "IBMEC",
      faculdade: "IBMEC",
      cursos: "Atlética Geral — Todos os cursos (Administração, Economia, Direito, Engenharias, Relações Internacionais, Ciência de Dados)",
      instagram: "@atleticaibmecbh",
      url: "https://www.instagram.com/atleticaibmecbh/",
      imagem: null,
      banner: "linear-gradient(120deg, #002B5C 0%, #1D4ED8 100%)",
      bg: "#002B5C",
      fg: "#F4C430"
    },

    // ==================== DOM HELDER (1) ====================
    {
      id: 45,
      nome: "Atlética Dom Helder",
      sigla: "AAADHC",
      faculdade: "Dom Helder",
      cursos: "Atlética Geral — Todos os cursos (Direito, Engenharias, Arquitetura e Urbanismo, Ciência da Computação)",
      instagram: "@atleticadhc_",
      url: "https://www.instagram.com/atleticadhc_/",
      imagem: null,
      banner: "linear-gradient(120deg, #881337 0%, #18181B 100%)",
      bg: "#881337",
      fg: "#FFFFFF"
    }
  ];

  const gridAtleticas = document.getElementById('grid-atleticas');
  const inputBusca = document.getElementById('input-busca-atletica');
  const formBusca = document.getElementById('form-busca-atleticas');
  const btnLimparInput = document.getElementById('btn-limpar-input');
  const pillsFaculdades = document.querySelectorAll('.pill-faculdade');
  const contadorResultados = document.getElementById('contador-resultados');
  const textoFiltroAtivo = document.getElementById('texto-filtro-ativo');
  const btnResetarTudo = document.getElementById('btn-resetar-tudo');
  const estadoVazio = document.getElementById('estado-vazio');
  const mensagemVazio = document.getElementById('mensagem-vazio');
  const btnRestaurarVazio = document.getElementById('btn-restaurar-vazio');
  const btnMobileMenu = document.getElementById('btn-mobile-menu');
  const mobileMenu = document.getElementById('mobile-menu');

  const modalCadastro = document.getElementById('modal-cadastro');
  const btnNavCadastrar = document.getElementById('btn-nav-cadastrar');
  const btnBannerCadastrar = document.getElementById('btn-banner-cadastrar');
  const btnFecharModal = document.getElementById('btn-fechar-modal');
  const btnCancelarModal = document.getElementById('btn-cancelar-modal');
  const formNovaAtletica = document.getElementById('form-nova-atletica');
  const toastMsg = document.getElementById('toast-msg');
  const toastTexto = document.getElementById('toast-texto');

  let faculdadeSelecionada = 'todas';
  let termoPesquisa = '';
  let toastTimeout = null;

  const instagramSVG = `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  `;

  function normalizarTexto(texto) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function gerarEscudoSVG(atletica) {
    const fontSize = atletica.sigla.length > 5 ? '13' : '16';
    return `
      <svg viewBox="0 0 80 88" width="38" height="38" xmlns="http://www.w3.org/2000/svg">
        <path d="M40 4 L72 16 V44 C72 64 58 77 40 84 C22 77 8 64 8 44 V16 L40 4 Z" fill="${atletica.bg}" stroke="${atletica.fg}" stroke-width="3.5"/>
        <path d="M40 12 L64 21 V43 C64 59 53 69 40 75 C27 69 16 59 16 43 V21 L40 12 Z" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1.5"/>
        <polygon points="40,18 42.2,23.5 48,24 43.6,27.8 45,33.5 40,30.4 35,33.5 36.4,27.8 32,24 37.8,23.5" fill="${atletica.fg}"/>
        <text x="40" y="54" text-anchor="middle" fill="#FFFFFF" font-family="'Anton', sans-serif" font-size="${fontSize}" letter-spacing="0.8">${atletica.sigla}</text>
      </svg>
    `;
  }

  function mostrarToast(mensagem) {
    toastTexto.textContent = mensagem;
    toastMsg.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastMsg.classList.remove('show');
    }, 3500);
  }

  function renderizarCards() {
    const termoNormalizado = normalizarTexto(termoPesquisa);
    const faculdadeNormalizada = normalizarTexto(faculdadeSelecionada);

    const filtradas = atleticas.filter(item => {
      const bateFaculdade = faculdadeSelecionada === 'todas' ||
        normalizarTexto(item.faculdade) === faculdadeNormalizada;

      const conteudoBuscavel = normalizarTexto([
        item.nome,
        item.sigla,
        item.faculdade,
        item.cursos,
        item.instagram
      ].join(' '));

      const bateTexto = !termoNormalizado || conteudoBuscavel.includes(termoNormalizado);

      return bateFaculdade && bateTexto;
    });

    gridAtleticas.innerHTML = '';

    if (filtradas.length === 0) {
      contadorResultados.textContent = '0 atléticas encontradas';
      estadoVazio.classList.add('visible');
      const termoExibido = termoPesquisa.trim() || faculdadeSelecionada;
      mensagemVazio.textContent = `Não encontramos nenhuma atlética cadastrada para "${termoExibido}".`;
    } else {
      estadoVazio.classList.remove('visible');
      contadorResultados.textContent = filtradas.length === 1
        ? '1 atlética encontrada'
        : `${filtradas.length} atléticas encontradas`;

      filtradas.forEach(atletica => {
        const cardLink = document.createElement('a');
        cardLink.href = atletica.url;
        cardLink.target = '_blank';
        cardLink.rel = 'noopener noreferrer';
        cardLink.className = 'atletica-card';

        const bannerStyle = atletica.banner
          ? `style="background: ${atletica.banner};"`
          : '';

        const conteudoEscudo = atletica.imagem
          ? `<img src="${atletica.imagem}" alt="Escudo ${atletica.nome}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
             <div class="crest-fallback" style="display:none;">${gerarEscudoSVG(atletica)}</div>`
          : `<div class="crest-fallback">${gerarEscudoSVG(atletica)}</div>`;

        cardLink.innerHTML = `
          <div class="card-top" ${bannerStyle}>
            <div class="crest-box">${conteudoEscudo}</div>
            <span class="institution-pill">${atletica.faculdade}</span>
          </div>

          <div class="card-body">
            <h2 class="atletica-name">${atletica.nome}</h2>
            <p class="atletica-handle">${atletica.instagram}</p>
            <p class="atletica-courses">${atletica.cursos}</p>
          </div>

          <div class="card-footer">
            <span class="contact-text">Entrar em contato</span>
            <span class="ig-badge-icon">${instagramSVG}</span>
          </div>
        `;

        gridAtleticas.appendChild(cardLink);
      });
    }

    atualizarIndicadorFiltro();
  }

  function atualizarIndicadorFiltro() {
    const temFaculdade = faculdadeSelecionada !== 'todas';
    const temTexto = termoPesquisa.trim().length > 0;

    if (!temFaculdade && !temTexto) {
      textoFiltroAtivo.textContent = 'Exibindo todas as agremiações cadastradas';
      btnResetarTudo.classList.remove('visible');
      return;
    }

    btnResetarTudo.classList.add('visible');

    if (temFaculdade && temTexto) {
      textoFiltroAtivo.innerHTML = `Resultados para: <strong>${faculdadeSelecionada}</strong> • "${termoPesquisa.trim()}"`;
    } else if (temFaculdade) {
      textoFiltroAtivo.innerHTML = `Resultados para: <strong>${faculdadeSelecionada}</strong>`;
    } else {
      textoFiltroAtivo.innerHTML = `Resultados para: <strong>"${termoPesquisa.trim()}"</strong>`;
    }
  }

  function limparFiltros() {
    faculdadeSelecionada = 'todas';
    termoPesquisa = '';
    inputBusca.value = '';
    btnLimparInput.classList.remove('visible');
    pillsFaculdades.forEach(p => {
      p.classList.toggle('active', p.dataset.faculdade === 'todas');
    });
    renderizarCards();
  }

  function abrirModal() {
    modalCadastro.classList.add('open');
    document.getElementById('nova-nome').focus();
  }

  function fecharModal() {
    modalCadastro.classList.remove('open');
  }

  inputBusca.addEventListener('input', () => {
    termoPesquisa = inputBusca.value;
    btnLimparInput.classList.toggle('visible', termoPesquisa.length > 0);
    renderizarCards();
  });

  formBusca.addEventListener('submit', (evento) => {
    evento.preventDefault();
    termoPesquisa = inputBusca.value;
    renderizarCards();
  });

  btnLimparInput.addEventListener('click', () => {
    termoPesquisa = '';
    inputBusca.value = '';
    btnLimparInput.classList.remove('visible');
    inputBusca.focus();
    renderizarCards();
  });

  pillsFaculdades.forEach(pill => {
    pill.addEventListener('click', () => {
      pillsFaculdades.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      faculdadeSelecionada = pill.dataset.faculdade;
      renderizarCards();
    });
  });

  btnResetarTudo.addEventListener('click', limparFiltros);
  btnRestaurarVazio.addEventListener('click', limparFiltros);

  btnNavCadastrar.addEventListener('click', abrirModal);
  btnBannerCadastrar.addEventListener('click', abrirModal);
  btnFecharModal.addEventListener('click', fecharModal);
  btnCancelarModal.addEventListener('click', fecharModal);

  modalCadastro.addEventListener('click', (evento) => {
    if (evento.target === modalCadastro) fecharModal();
  });

  document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && modalCadastro.classList.contains('open')) {
      fecharModal();
    }
  });

  formNovaAtletica.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nomeDigitado = document.getElementById('nova-nome').value.trim();
    const faculdadeDigitada = document.getElementById('nova-faculdade').value;
    const cursosDigitados = document.getElementById('nova-cursos').value.trim();
    let instaDigitado = document.getElementById('nova-instagram').value.trim();

    if (!nomeDigitado || !cursosDigitados || !instaDigitado) return;

    if (!instaDigitado.startsWith('@')) {
      instaDigitado = '@' + instaDigitado.replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/$/, '');
    }

    const usuarioLimpo = instaDigitado.replace('@', '');
    const siglaGerada = nomeDigitado
      .replace(/^atl[eé]tica\s+/i, '')
      .split(/\s+/)[0]
      .substring(0, 7)
      .toUpperCase();

    const novaAtletica = {
      id: atleticas.length + 1,
      nome: nomeDigitado,
      sigla: siglaGerada || 'ATL',
      faculdade: faculdadeDigitada,
      cursos: cursosDigitados,
      instagram: instaDigitado,
      url: `https://www.instagram.com/${usuarioLimpo}/`,
      imagem: null,
      banner: "linear-gradient(120deg, #133820 0%, #1D4E2E 100%)",
      bg: '#133820',
      fg: '#F4C430'
    };

    atleticas.unshift(novaAtletica);
    formNovaAtletica.reset();
    fecharModal();
    limparFiltros();
    mostrarToast(`${novaAtletica.nome} adicionada ao mural!`);
  });

  btnMobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });

  renderizarCards();
});
