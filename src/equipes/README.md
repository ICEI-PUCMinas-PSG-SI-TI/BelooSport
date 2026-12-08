# Portal BelôSport – Cadastro e Interface das Equipes

Projeto do Trabalho Interdisciplinar – Aplicações Web (PUC Minas), Sprint 3.
**Equipe:** BelôSport (T1-03) · **Aluna:** Clarissa Teixeira da Silva · **Requisito 6:** Cadastro e Interface das Equipes (CI – CRUD)

O BelôSport é uma plataforma web para divulgar modalidades esportivas não convencionais em Belo Horizonte. Esta entrega permite que equipes amadoras **cadastrem, visualizem, editem e excluam** seus dados, com armazenamento permanente no **JSONServer**.

## Funcionalidades

| Página | Arquivo | O que faz |
|---|---|---|
| Equipes (inicial) | `html/equipes.html` | Botão **Cadastrar equipes +** (leva ao formulário) e **newsletter** (guarda o e-mail no JSONServer) |
| Gestão de equipes | `html/cadastro.html` | Formulário de cadastro, tabela de equipes e botões **Editar** e **Excluir** (CRUD completo) |
| Vitrine de equipes | `html/lista.html` | Cartões com todas as equipes, pesquisa, filtro por modalidade e ordenação |

- **Regra de autoria:** só quem cadastrou a equipe consegue editá-la ou excluí-la. Nas demais, os botões ficam desativados e o código confere a autoria novamente antes de qualquer alteração.
- **Alerts didáticos:** cada página abre com um alert explicando suas funções, e cada botão explica o que faz ao ser clicado. Para desligar, mude `ALERTAS_ATIVOS` para `false` em `js/comum.js`.
- **Responsivo:** Bootstrap 5, funciona em celular e desktop.
- Os botões do menu (Início, Esportes, Eventos, Mapa, Sobre, Informações) pertencem a outras Sprints e só exibem um aviso.

## Tecnologias

HTML5, CSS3, JavaScript (DOM + Fetch API), Bootstrap 5.3 (via CDN) e JSONServer 0.17.4 (API REST). Sem React, Angular, Vue ou backend próprio, conforme as regras do trabalho.

## Estrutura de pastas

```
belosport/src/equipes
├── db.json              banco de dados (JSONServer)
├── package.json         script "npm start"
├── index.html           redireciona para html/equipes.html
├── html/                equipes.html, cadastro.html, lista.html
├── css/estilo.css       cores, fontes e componentes
├── js/                  comum.js, equipes.js, cadastro.js, lista.js
├── img/logo.png
└── docs/img/            prints das telas
```

## Como executar

1. Instale o [Node.js](https://nodejs.org) (versão 18 ou superior).
2. Abra o terminal dentro da pasta do projeto.
3. Instale as dependências: `npm install`
4. Ligue o servidor: `npm start`
5. Abra no navegador: **http://localhost:3000/html/equipes.html**

Deixe o terminal aberto enquanto usa o site. É necessário internet para carregar Bootstrap e as fontes do Google.
Se abrir os arquivos HTML pelo Live Server do VS Code, mantenha também o `npm start` rodando (a API fica em `http://localhost:3000`).

## Estrutura de dados (db.json)

```json
{
  "equipes": [
    {
      "id": 1,
      "nome": "Ultimate BH",
      "modalidade": "Ultimate Frisbee",
      "responsavel": "Marcos Almeida",
      "instagram": "@exemplo_ultimatebh",
      "whatsapp": "(31) 91234-5678",
      "donoId": "dono-exemplo-1",
      "criadoEm": "2026-10-20T14:00:00.000Z",
      "localRegiao": "Parque Municipal (Centro-Sul) - Ambiente aberto",
      "perfilIniciante": "Aula experimental sáb 9h · Intensidade moderada / Médio impacto · Empresta discos",
      "gratuidadeRegras": "Gratuito · Jogo de disco sem contato · Potencial de apoio local",
      "tipoPratica": "Prática esportiva em equipe, com foco em habilidades de lançamento e recepção de disco.",
      "faixaEtaria": "A partir de 16 anos",
      "frequenciaHobby": "Precisa de prática regular, com treinos semanais e participação em campeonatos locais.",
      "aceitaIniciantes": "Sim, iniciantes são bem-vindos e há aulas introdutórias disponíveis.",
      "custosEquipamentos": "Não há custos de inscrição, mas recomenda-se trazer roupas confortáveis e tênis adequado para esportes.",
      "selecaoEquipe": "A equipe realiza seletivas anuais para novos membros, geralmente no início da temporada."
    },
    {
      "id": 2,
      "nome": "Peteca Pampulha",
      "modalidade": "Peteca",
      "responsavel": "Juliana Ribeiro",
      "instagram": "@petecapampulha",
      "whatsapp": "(31) 98765-4321",
      "donoId": "dono-exemplo-2",
      "criadoEm": "2026-10-21T18:30:00.000Z",
      "localRegiao": "Praia da Pampulha (Região Norte) - Ambiente aberto",
      "perfilIniciante": "Aula experimental dom 10h · Intensidade leve / Baixo impacto · Fornece petecas",
      "gratuidadeRegras": "Gratuito · Jogo de peteca sem contato · Potencial de apoio local",
      "tipoPratica": "Prática esportiva individual e em dupla, com foco em habilidades de lançamento e recepção da peteca.",
      "faixaEtaria": "A partir de 12 anos",
      "frequenciaHobby": "Precisa de prática regular, com treinos semanais e participação em torneios locais.",
      "aceitaIniciantes": "Sim, iniciantes são bem-vindos e há aulas introdutórias disponíveis.",
      "custosEquipamentos": "Não há custos de inscrição, mas recomenda-se trazer roupas confortáveis e tênis adequado para esportes.",
      "selecaoEquipe": "A equipe realiza seletivas anuais para novos membros, geralmente no início da temporada."
    },
    {
      "id": 3,
      "nome": "Slackline Mineiro",
      "modalidade": "Slackline",
      "responsavel": "Rafael Duarte",
      "instagram": "@exemplo_slacklinemg",
      "whatsapp": "(31) 99876-5432",
      "donoId": "dono-exemplo-3",
      "criadoEm": "2026-10-22T10:15:00.000Z",
      "localRegiao": "Centro de São João (Região Sul) - Ambiente aberto",
      "perfilIniciante": "Aula experimental dom 10h · Intensidade leve / Baixo impacto · Fornece slacklines",
      "gratuidadeRegras": "Gratuito · Prática em slackline sem contato · Potencial de apoio local",
      "tipoPratica": "Prática esportiva individual e em dupla, com foco em habilidades de equilíbrio e controle da slackline.",
      "faixaEtaria": "A partir de 12 anos",
      "frequenciaHobby": "Precisa de prática regular, com treinos semanais e participação em competições locais.",    
      "aceitaIniciantes": "Sim, iniciantes são bem-vindos e há aulas introdutórias disponíveis.",
      "custosEquipamentos": "Não há custos de inscrição, mas recomenda-se trazer roupas confortáveis e tênis adequado para esportes.",
      "selecaoEquipe": "A equipe realiza seletivas anuais para novos membros, geralmente no início da temporada." 
      
    },
    {
      "id": 4,
      "nome": "feluma",
      "modalidade": "football",
      "responsavel": "clarissa",
      "instagram": "@kl_clara4",
      "whatsapp": "(31) 98949-8038",
      "donoId": "dono-1793757427798-jwspemnc",
      "criadoEm": "2026-11-04T02:02:39.678Z",
      "localRegiao": "Campo do bairro São João Batista (Região Norte) - Ambiente aberto",
      "custosEquipamentos": "Não há custos de inscrição, mas recomenda-se trazer roupas confortáveis e tênis adequado para esportes.",
      "aceitaIniciantes": "Sim, iniciantes são bem-vindos e há aulas introdutórias disponíveis.",
      "selecaoEquipe": "A equipe realiza seletivas anuais para novos membros, geralmente no início da temporada.",
      "seletivasIniciativas": "A equipe realiza seletivas anuais para novos membros, geralmente no início da temporada.",
      "faixaEtaria": "A partir de 12 anos",
      "frequenciaHobby": "Precisa de prática regular, com treinos semanais e participação em competições locais.",
      "perfilIniciante": "Aula experimental dom 10h · Intensidade leve / Baixo impacto · Fornece equipamentos",
      "gratuidadeRegras": "Gratuito · Prática em football sem contato · Potencial de apoio local",
      "tipoPratica": "Prática esportiva individual e em equipe, com foco em habilidades de corrida, passe e recepção da bola."
    }
 
  ],
  "newsletter": [
    {
      "email": "claratds.so@gmail.com",
      "dataInscricao": "2026-11-04T01:56:56.331Z",
      "id": 1
    }
  ]
}
```

`donoId` identifica o navegador que cadastrou a equipe (guardado no `localStorage` como `belosportDonoId`). Ao editar, o campo `atualizadoEm` também é gravado.

## Operações do CRUD (API REST)

| Operação | Requisição | Onde |
|---|---|---|
| CREATE | `POST /equipes` | botão Salvar equipe |
| READ | `GET /equipes?_sort=id&_order=desc` | tabela e vitrine |
| UPDATE | `PATCH /equipes/:id` | botão Atualizar equipe |
| DELETE | `DELETE /equipes/:id` | botão Excluir |
| Newsletter | `GET` e `POST /newsletter` | página Equipes |

## Telas

**Página Equipes** – (1) Cadastrar equipes +, (2) campo de e-mail, (3) Enviar, (4) botão EQUIPES do menu
![Página Equipes](docs/img/01-pagina-equipes.png)

**Gestão de equipes** – (1) Nome, (2) Modalidade, (3) Responsável, (4) Instagram, (5) WhatsApp, (6) Salvar/Atualizar, (7) Cancelar edição, (8) modo do formulário, (9) tabela, (10) Editar, (11) Excluir
![Gestão de equipes](docs/img/02-gestao-de-equipes.png)

**Vitrine** – (1) pesquisa, (2) modalidade, (3) ordenação, (4) Limpar, (5) cartão de equipe
![Vitrine](docs/img/03-vitrine-de-equipes.png)

**Modo de edição**
![Edição](docs/img/04-modo-edicao.png)

**Equipes de outros usuários (botões bloqueados)**
![Bloqueio](docs/img/05-equipes-bloqueadas-outro-usuario.png)

**Mobile**

<img src="docs/img/07-mobile-equipes.png" width="220"> <img src="docs/img/08-mobile-menu.png" width="220"> <img src="docs/img/09-mobile-cadastro.png" width="220">

## Cenários de teste

| # | Cenário | Resultado esperado |
|---|---|---|
| 1 | Newsletter com e-mail válido | Mensagem de sucesso e registro em `newsletter` |
| 2 | E-mail inválido ou repetido | Mensagem de erro/aviso, sem duplicar |
| 3 | Clicar em Cadastrar equipes + | Alert explicativo e redirecionamento ao formulário |
| 4 | Salvar equipe preenchida | Nova linha na tabela, sem recarregar a página |
| 5 | Salvar com dados inválidos | Mensagem específica por campo |
| 6 | Editar e atualizar | Dados alterados na tabela e no `db.json` |
| 7 | Excluir (com confirmação) | Linha removida da tabela e do `db.json` |
| 8 | Abrir em outro navegador | Editar/Excluir desativados nas equipes alheias |
| 9 | Pesquisar, filtrar e ordenar na vitrine | Cartões atualizados na hora |
| 10 | JSONServer desligado | Alert explicando como rodar `npm start` |

## Autoria

Clarissa Teixeira da Silva – equipe BelôSport (T1-03) – PUC Minas.
