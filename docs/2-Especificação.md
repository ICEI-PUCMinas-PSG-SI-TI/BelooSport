# Especificações Do Projeto

Esta seção detalha a transição do espaço do problema (levantado na documentação de contexto) para a definição concreta da proposta de solução do Portal BelôSport (equipe T1-03), alinhando necessidades dos usuários e regras do sistema.

### Nesta parte do documento serão abordados:

O levantamento e a síntese das necessidades e obstáculos dos envolvidos no ecossistema esportivo de Belo Horizonte.   
A tradução dessas necessidades em perfis de usuários, histórias de usuários e proposta de valor.   
A definição do escopo funcional e não funcional da plataforma web.   

## Matriz CSD e Mapa de StakeHolders

![Matriz csd](matrizcsd.jpg)

![Mapa](mapa.jpg)

## Personas

### Persona 1

![Persona 1](Persona1.jpeg)

### Persona 2

![Persona 1](Persona2.jpeg)

### Persona 3

![Persona 1](Persona3.jpeg)

### Persona 4

![Persona 1](Persona4.jpeg)

### Persona 5

![Persona 1](Persona5.jpeg)

## Histórias de Usuários

![Usuario1](usuario1.jpg)![Usuario2](usuario2.jpg)![Usuario3](usuario3.jpg)![Usuario4](usuario4.jpg)![Usuario5](usuario5.jpg)![Usuario6](usuario6.jpg)![Usuario7](usuario7.jpg)


## 📋 Requisitos do Sistema

Os requisitos abaixo foram derivados das 5 personas e das 7 histórias de usuário do projeto de descoberta de novos esportes em Belo Horizonte(BelooSport).

### Requisitos Funcionais

<table> <thead> <tr><th>ID</th><th>Descrição do Requisito</th><th>Prioridade</th><th>Origem</th></tr> </thead> <tbody> <tr><td>RF-001</td><td>Exibir um catálogo visual de modalidades esportivas, com resumo explicativo de cada uma</td><td>ALTA</td><td>HU-1</td></tr> <tr><td>RF-002</td><td>Permitir filtrar modalidades por dia da semana e horário (ex.: sábados e domingos)</td><td>ALTA</td><td>HU-1</td></tr> <tr><td>RF-003</td><td>Permitir filtrar por custo, exibindo apenas projetos gratuitos ou equipes sem mensalidade</td><td>ALTA</td><td>HU-5</td></tr> <tr><td>RF-004</td><td>Exibir ficha técnica de cada modalidade com &quot;Nível de Intensidade&quot; e &quot;Impacto&quot;</td><td>ALTA</td><td>HU-3</td></tr> <tr><td>RF-005</td><td>Exibir mapa interativo de Belo Horizonte com a localização exata de onde praticar cada modalidade</td><td>ALTA</td><td>HU-5, HU-7</td></tr> <tr><td>RF-006</td><td>Indicar as equipes que oferecem aula experimental ou treino de integração para novos membros</td><td>ALTA</td><td>HU-2</td></tr> <tr><td>RF-007</td><td>Permitir que organizações esportivas, times e atléticas cadastrem e mantenham a página da equipe (perfil, locais de treino, horários e links de contato)</td><td>ALTA</td><td>HU-6</td></tr> <tr><td>RF-008</td><td>Permitir filtrar por ambiente de prática (aberto, como parques e praças, ou fechado)</td><td>MÉDIA</td><td>HU-2</td></tr> <tr><td>RF-009</td><td>Permitir filtrar por proximidade ou bairro do usuário e apoiar o planejamento da rota até o local</td><td>MÉDIA</td><td>HU-5</td></tr> <tr><td>RF-010</td><td>Permitir filtrar por tipo de esporte (individual ou coletivo) e por perfil do público (iniciante, inclusivo, faixa etária)</td><td>MÉDIA</td><td>Personas 1, 3, 5</td></tr> <tr><td>RF-011</td><td>Informar se a equipe oferece empréstimo de equipamento ou o custo estimado de equipamentos iniciais</td><td>MÉDIA</td><td>HU-4</td></tr> <tr><td>RF-012</td><td>Exibir vídeo curto ou resumo dinâmico com as regras e o básico da tática de cada modalidade</td><td>MÉDIA</td><td>HU-4, Persona 5</td></tr> <tr><td>RF-013</td><td>Permitir que usuários leiam e publiquem avaliações e depoimentos sobre a receptividade das equipes a iniciantes</td><td>MÉDIA</td><td>HU-3</td></tr> <tr><td>RF-014</td><td>Permitir que as equipes divulguem um calendário de seletivas, peneiras e eventos</td><td>MÉDIA</td><td>HU-6</td></tr> <tr><td>RF-015</td><td>Disponibilizar a instituições públicas e patrocinadores um painel com as modalidades em ascensão e as regiões de BH onde são praticadas</td><td>BAIXA</td><td>HU-7</td></tr> </tbody> </table>

### Requisitos não Funcionais

<table> <thead> <tr><th>ID</th><th>Descrição do Requisito</th><th>Prioridade</th></tr> </thead> <tbody> <tr><td>RNF-001</td><td>O sistema deve ser responsivo para rodar em dispositivos móveis</td><td>ALTA</td></tr> <tr><td>RNF-002</td><td>O sistema deve ser gratuito para o usuário final</td><td>ALTA</td></tr> <tr><td>RNF-003</td><td>O sistema deve tratar dados pessoais conforme a LGPD, com atenção ao consentimento no caso de usuários menores de idade</td><td>ALTA</td></tr> <tr><td>RNF-004</td><td>O sistema deve processar requisições do usuário em no máximo 3s</td><td>MÉDIA</td></tr> <tr><td>RNF-005</td><td>O sistema deve ser leve e funcionar bem em conexões móveis lentas</td><td>MÉDIA</td></tr> <tr><td>RNF-006</td><td>A interface deve ser simples e acolhedora, permitindo chegar a uma modalidade em poucos toques, mesmo sem conhecimento esportivo prévio</td><td>MÉDIA</td></tr> <tr><td>RNF-007</td><td>Avaliações e conteúdos enviados por usuários e equipes devem passar por moderação</td><td>MÉDIA</td></tr> <tr><td>RNF-008</td><td>O sistema deve seguir boas práticas de acessibilidade (WCAG 2.1 nível AA)</td><td>BAIXA</td></tr> <tr><td>RNF-009</td><td>O sistema deve funcionar nas versões atuais dos principais navegadores (Chrome, Safari, Firefox e Edge)</td><td>BAIXA</td></tr> <tr><td>RNF-010</td><td>O sistema deve estar disponível pelo menos 99% do tempo</td><td>BAIXA</td></tr> </tbody> </table>

### Rastreabilidade

Rastreabilidade (Histórias de Usuário → Requisitos)
<table> <thead> <tr><th>História de Usuário</th><th>Requisitos relacionados</th></tr> </thead> <tbody> <tr><td>HU-1 · Estudante Universitário</td><td>RF-001, RF-002</td></tr> <tr><td>HU-2 · Profissional Home Office</td><td>RF-006, RF-008</td></tr> <tr><td>HU-3 · Iniciante Sedentário</td><td>RF-004, RF-013</td></tr> <tr><td>HU-4 · Personal Trainer</td><td>RF-011, RF-012</td></tr> <tr><td>HU-5 · Estudante do Ensino Médio</td><td>RF-003, RF-005, RF-009, RNF-002</td></tr> <tr><td>HU-6 · Organização Esportiva / Time / Atlética</td><td>RF-007, RF-014</td></tr> <tr><td>HU-7 · Instituição Pública / Patrocinador</td><td>RF-005, RF-015</td></tr> </tbody> </table>

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

|ID| Restrição                                             |
|--|-------------------------------------------------------|
|01| O projeto deverá ser entregue até o final do semestre |
|02| Não pode ser desenvolvido um módulo de backend        |
