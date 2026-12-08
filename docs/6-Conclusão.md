## 6. Conclusão

O desenvolvimento do **Portal BelôSport** permitiu estruturar uma proposta digital voltada à descoberta de modalidades esportivas não convencionais, eventos, locais de prática e equipes em Belo Horizonte e região. A partir das etapas de contexto, *Product Discovery* e *Product Design*, a equipe estruturou as dores dos diferentes perfis de usuários — como a falta de centralização das informações, o receio de iniciantes e a dificuldade de encontrar opções acessíveis e alinhadas à rotina — e traduziu esses pontos em funcionalidades implementadas na aplicação web e organizadas no repositório do projeto.

Do ponto de vista do processo de desenvolvimento, a organização do trabalho em *sprints*, a definição de responsabilidades por requisito e o versionamento no GitHub ajudaram a consolidar a base do código e da documentação de forma mais estruturada ao longo do semestre.

### Limitações da solução

Apesar dos avanços alcançados, a solução apresenta limitações inerentes ao escopo e ao prazo da disciplina:

* **Persistência local sem backend dedicado:** a ausência de um servidor de backend e de um banco de dados remoto centralizado faz com que parte da persistência dependa de armazenamento local no navegador (`LocalStorage`) ou execução local (`json-server`), limitando o compartilhamento de dados em tempo real entre múltiplos usuários em produção.
* **Testes com usuários reais e validação contínua:** embora as funcionalidades tenham sido verificadas durante o desenvolvimento, há espaço para ampliar testes práticos de usabilidade com iniciantes, praticantes e gestores de equipes para refinar fluxos e regras.

### Trabalhos futuros e novas linhas de estudo

Como continuidade do projeto, sugerem-se os seguintes caminhos:

* **Implementação de backend, autenticação e banco de dados:** evoluir a arquitetura para suportar persistência em nuvem, controle de acesso, validação de dados e gestão de equipes e eventos por administradores.
* **Aprimoramento de mapas, filtros e acessibilidade:** expandir o mapeamento geográfico com informações mais detalhadas de rotas de transporte público, acessibilidade física, custos e empréstimo de equipamentos, além de aplicar critérios formais de acessibilidade digital e responsividade.
* **Estudos de usabilidade e impacto comunitário:** realizar testes estruturados com o público-alvo e parcerias com equipes amadoras, atléticas e espaços esportivos de BH para avaliar a adesão e o impacto da plataforma na prática esportiva local.
