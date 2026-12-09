## Projeto da Solução

### Tecnologias Utilizadas

O desenvolvimento do **Portal BelôSport** utilizou tecnologias *web* voltadas ao *front-end*, armazenamento local e apoio ao trabalho em equipa:

* **Linguagens:** HTML5, CSS3 e JavaScript (ES6+).
* **Bibliotecas e *frameworks*:** Bootstrap (estruturação responsiva e componentes de interface) e Leaflet 1.9.4 via CDN (renderização do mapa interativo, marcadores, *popups* e camadas).
* **Serviços, APIs e persistência de dados:** APIs nativas do DOM no navegador (`getElementById`, `querySelectorAll`, `addEventListener`, `dataset`, `classList`), `LocalStorage`, `json-server` para simulação de dados em ambiente local, Google Fonts e camadas de mapa do Esri ArcGIS Online (*World Topo Map*, *World Imagery* e *World Boundaries and Places*).
* **Ferramentas de desenvolvimento e organização:** Visual Studio Code, Git e GitHub para controle de versão e hospedagem do código e da documentação, além de ferramentas de apoio visual e gestão de tarefas da equipe.

No fluxo de interação, o utilizador aciona elementos na interface (HTML, CSS e Bootstrap), o JavaScript captura o evento e aplica as regras da funcionalidade, consulta ou persiste dados (via `LocalStorage`, `json-server` ou serviços externos carregados na página) e atualiza o DOM para apresentar a resposta no ecrã.

![Fluxo de interação e tecnologias do Portal BelôSport](images/fluxo-tecnologias.png)

### User Flow, Storyboards e Wireframes

#### User Flow
O fluxo do utilizador representa o percurso de navegação pela plataforma a partir da página inicial até às funcionalidades principais, como explorar modalidades, consultar detalhes de um esporte, ver eventos, abrir o mapa interativo, gerir equipas, participar no *chat* ou enviar mensagens de contacto.

![Fluxo do utilizador](images/user-flow.png)

#### Storyboards e Wireframes
Os esboços e *wireframes* definem a estrutura visual e a organização dos componentes das páginas do **Portal BelôSport**, orientando a disposição de menus, destaques, filtros, cartões de conteúdo e formulários antes e durante a implementação.

![Wireframes do Portal BelôSport](images/wireframes.png)

### Arquitetura da Solução

A solução segue uma arquitetura *front-end* sem servidor *back-end* próprio, dividida em páginas e módulos especializados (*Home*, *Esportes*, *Eventos*, *Mapa*, *Equipes*, *Chat*, *Favoritos* e *Fale Conosco / Newsletter*). Cada módulo reúne estrutura HTML, estilos CSS/Bootstrap e *scripts* JavaScript responsáveis pela interação, manipulação do DOM e persistência dos dados em `LocalStorage` ou `json-server`.

![Diagrama da arquitetura da solução](images/arquitetura-solucao.png)

### Interface do Sistema

A interface do **Portal BelôSport** foi estruturada para permitir a navegação simples entre a descoberta de modalidades, eventos, locais, equipas e canais de interação em Belo Horizonte.

#### Tela principal do sistema (*Home Page*)
Apresenta a identidade do portal, mensagens de destaque e botões de acesso rápido para explorar esportes e consultar eventos gratuitos na região.

![Tela principal do sistema](images/tela-home.png)

#### Catálogo e Detalhes de Modalidades
Permite visualizar as modalidades disponíveis, aplicar buscas/filtros por categoria e abrir os detalhes específicos de cada esporte selecionado.

![Tela do catálogo de esportes](images/tela-esportes.png)

#### Mural de Eventos e Favoritos (*Meus Eventos*)
Exibe os eventos esportivos gratuitos e pagos com informações de data, local e horário, permitindo também guardar eventos de interesse.

![Tela de eventos](images/tela-eventos.png)

#### Mapa Interativo de Locais e Locomoção
Apresenta pontos de prática esportiva em Belo Horizonte com marcadores, camadas e informações de localização.

![Tela do mapa interativo](images/tela-mapa.png)

#### Cadastro e Interface das Equipes (CRUD)
Permite cadastrar, listar, editar e remover informações e contactos de equipas amadoras na plataforma.

![Tela de gestão de equipas](images/tela-equipes.png)

#### Fórum Comunitário (*Chat*) e Contacto (*Fale Conosco / Newsletter*)
Disponibiliza espaços de interação da comunidade sobre treinos, envio de dúvidas/sugestões e inscrição de e-mail para novidades.

![Tela de contacto e comunidade](images/tela-contato.png)
