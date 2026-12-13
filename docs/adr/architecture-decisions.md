# Decisões arquiteturais — Takamiya

Consolidação da etapa 00.10 e revisões de modelagem de 10/12/2026, preparada em 12/12/2026. Os IDs ADR-001–018 são os identificadores do planejamento recuperados; o texto é uma síntese, não transcrição literal. Estado aceito no planejamento não implica implementação ou validação operacional.

Preservar [ADR operacional 0001](0001-environment-and-persistence.md). Ela possui numeração própria; não substituir. Os registros de planejamento estão reunidos neste documento, mantendo seus identificadores originais.

| ID      | Decisão                                                                     | Estado                 |
| ------- | --------------------------------------------------------------------------- | ---------------------- |
| ADR-001 | [Monólito modular](#adr-001)                                                | Aceita no planejamento |
| ADR-002 | [Clean Architecture pragmática](#adr-002)                                   | Aceita no planejamento |
| ADR-003 | [Ports and Adapters](#adr-003)                                              | Aceita no planejamento |
| ADR-004 | [Comunicação interna direta](#adr-004)                                      | Aceita no planejamento |
| ADR-005 | [NestJS Standalone](#adr-005)                                               | Aceita no planejamento |
| ADR-006 | [PostgreSQL + TypeORM](#adr-006)                                            | Aceita no planejamento |
| ADR-007 | [Persistência de notificações](#adr-007)                                    | Aceita no planejamento |
| ADR-008 | [Monitoramento centralizado de preços](#adr-008)                            | Aceita no planejamento |
| ADR-009 | [Agendamento interno](#adr-009)                                             | Aceita no planejamento |
| ADR-010 | [Infraestrutura de custo zero](#adr-010)                                    | Aceita no planejamento |
| ADR-011 | [Representação monetária](#adr-011)                                         | Aceita no planejamento |
| ADR-012 | [Identidade de produto por loja](#adr-012)                                  | Aceita no planejamento |
| ADR-013 | [Testes automatizados e CI](#adr-013)                                       | Aceita no planejamento |
| ADR-014 | [Privacy by Design](#adr-014)                                               | Aceita no planejamento |
| ADR-015 | [Simplicidade primeiro](#adr-015)                                           | Aceita no planejamento |
| ADR-016 | [Utilizar VARCHAR com CHECK em vez de ENUM nativo](#adr-016)                | Aceita no planejamento |
| ADR-017 | [Utilizar migrations como fonte oficial da estrutura do banco](#adr-017)    | Aceita no planejamento |
| ADR-018 | [Utilizar catálogo sob demanda e preservar o histórico comercial](#adr-018) | Aceita no planejamento |

## Restrições transversais

- Wishlist: 40 produtos comerciais de jogos e 80 produtos de DLC em cotas independentes por usuário, inclusive pausados; lojas diferentes ocupam posições distintas. Limite global: 500 produtos comerciais distintos ativos, sem multiplicação por região/moeda. PD01–PD07 resolvidas e aprovadas pelo responsável.
- Não executar SQL de referência diretamente nem implementar módulos durante a PAUSE.
- A05 (digests de imagens) permanece adiada até a primeira release.
- Backup externo protegido ainda a confirmar; hospedagem de produção não validada.
- Os vínculos com requisitos são propostas de rastreabilidade, não evidências de implementação.

---

<a id="adr-001"></a>

## ADR-001 — Monólito modular

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

O MVP atende uma comunidade pequena com orçamento zero.

### Decisão

Manter uma aplicação implantável, dividida em módulos de negócio.

### Justificativa

Reduz operação e facilita evolução incremental.

### Consequências e limitações

Isolamento lógico exige disciplina; módulos não devem acessar detalhes internos uns dos outros.

### Rastreabilidade

RNF037; RNF035–036. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-002"></a>

## ADR-002 — Clean Architecture pragmática

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Regras de negócio precisam sobreviver a mudanças de framework.

### Decisão

Separar domínio, aplicação, infraestrutura e apresentação quando necessário; domínio independente de NestJS, Discord.js e TypeORM.

### Justificativa

Facilita testes e manutenção sem camadas artificiais.

### Consequências e limitações

Mapeamentos e interfaces têm custo; introduzi-los quando houver responsabilidade real.

### Rastreabilidade

RNF038–039; RNF058. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-003"></a>

## ADR-003 — Ports and Adapters

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Lojas têm contratos e capacidades diferentes.

### Decisão

Definir portas de integração e adaptadores específicos; normalizar respostas e validar dados externos.

### Justificativa

Permite substituir fornecedores sem reescrever regras centrais.

### Consequências e limitações

Cada adaptador exige testes de contrato; não presumir capacidades inexistentes.

### Rastreabilidade

RNF046–051; RN048–056. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-004"></a>

## ADR-004 — Comunicação interna direta

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

O MVP não precisa de infraestrutura distribuída.

### Decisão

Usar chamadas explícitas entre serviços e casos de uso, sem Event Bus, brokers, Redis ou RabbitMQ.

### Justificativa

Fluxos previsíveis, menor consumo e depuração simples.

### Consequências e limitações

Dependências devem ser unidirecionais quando possível; evitar ciclos.

### Rastreabilidade

RNF037–039; RNF076. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-005"></a>

## ADR-005 — NestJS Standalone

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

O bot recebe interações pelo Discord, sem necessidade inicial de HTTP.

### Decisão

Usar contexto NestJS Standalone, Node 24, TypeScript estrito ESM; integrar Discord.js na fase funcional.

### Justificativa

Aproveita DI e ciclo de vida sem servidor web desnecessário.

### Consequências e limitações

Integração futura que exigir HTTP deverá ser avaliada separadamente.

### Rastreabilidade

RNF040; RNF053; RNF018. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-006"></a>

## ADR-006 — PostgreSQL + TypeORM

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

O domínio possui relacionamentos e operações transacionais.

### Decisão

Adotar PostgreSQL 18 e TypeORM; separar modelos de domínio da persistência; ambientes e roles distintos conforme ADR operacional.

### Justificativa

Integridade relacional, constraints e transações.

### Consequências e limitações

Exige manutenção do banco e testes de integração; não usar sincronização automática.

### Rastreabilidade

RNF026–031; RNF044. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-007"></a>

## ADR-007 — Persistência de notificações

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Reinicializações e falhas não devem causar alertas repetidos.

### Decisão

Persistir notificações PENDING, SENT, FAILED e CANCELLED e destinatários; registrar intenção e reservar processamento em transação PostgreSQL/TypeORM, impedir concorrência sobre a mesma notificação, revalidar elegibilidade, limitar tentativas, registrar falhas e resultados inconclusivos e reconciliar resultados ambíguos antes de reenviar quando possível. Deduplicar por usuário, servidor, ocorrência e preço, sem reenvio indiscriminado.

### Justificativa

Permite recuperação e rastreabilidade sem outbox genérica.

### Consequências e limitações

Discord e banco não compartilham transação: não prometer garantia absoluta exactly-once. PD05 aprova a política; a representação física de reserva/recuperação, seus prazos e parâmetros ainda precisam ser projetados e testados. Nenhuma alteração do DDL foi feita. Manter chamadas diretas, sem Redis, RabbitMQ ou Event Bus.

### Rastreabilidade

RF061–071; RN041–047; RNF027–029. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-008"></a>

## ADR-008 — Monitoramento centralizado de preços

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Vários usuários podem acompanhar o mesmo produto.

### Decisão

Compartilhar consultas por produto comercial, região e moeda; ciclo inicial de 60 minutos; limitar a 500 produtos comerciais distintos ativos globalmente, contando cada produto uma vez entre mercados. Controlar separadamente o orçamento de requisições por produto/região/moeda; Brasil/BRL inicialmente. Produtos sem interessados ativos liberam capacidade global; reativação exige capacidade disponível e validação contra concorrência, preservando histórico.

### Justificativa

Reduz tráfego e consumo.

### Consequências e limitações

Capacidade depende das APIs e de testes; falhas não alteram último preço válido.

### Rastreabilidade

RF052–060; RN048–056; RN084–087. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-009"></a>

## ADR-009 — Agendamento interno

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Monitoramento deve funcionar independentemente do CI.

### Decisão

Usar NestJS Schedule: preços a cada 60 min; biblioteca, novas DLCs e limpeza de retenção a cada 24 h; impedir sobreposição indevida.

### Justificativa

Sem serviço externo de agendamento.

### Consequências e limitações

Reinícios e ciclos demorados exigem recuperação; sincronização manual respeita 10 min.

### Rastreabilidade

RN073–080; RNF023. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-010"></a>

## ADR-010 — Infraestrutura de custo zero

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Orçamento mensal obrigatório de R$ 0.

### Decisão

Docker Compose, aplicação e PostgreSQL; avaliar hospedagem gratuita sem ativar recursos pagos. GitHub Actions somente CI.

### Justificativa

Portabilidade e baixo custo.

### Consequências e limitações

Disponibilidade de 99% e memória abaixo de 256 MB são metas, não garantias; hospedagem e ARM64/AMD64 requerem validação.

### Rastreabilidade

RNF025; RNF071–083. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-011"></a>

## ADR-011 — Representação monetária

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Ponto flutuante pode introduzir erros de arredondamento.

### Decisão

Armazenar dinheiro em centavos inteiros, com moeda e região; BRL inicialmente; distinguir zero confirmado de valor ausente.

### Justificativa

Comparações exatas e histórico consistente.

### Consequências e limitações

Converter na fronteira e validar limites e descontos; não inferir gratuidade.

### Rastreabilidade

RF043–051; RN048–056. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-012"></a>

## ADR-012 — Identidade de produto por loja

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Um jogo conceitual pode ter ofertas e propriedade diferentes por plataforma.

### Decisão

Separar Game e StoreProduct; identificar produto pela loja, tipo de ID externo (APP/PACKAGE/BUNDLE) e ID externo; vínculo com Game pode ser opcional conforme tipo. PD01: cada produto comercial de jogo ocupa uma posição da cota de 40; o mesmo jogo em duas lojas ocupa duas posições. DLCs usam cota independente de 80; pausas mantêm cotas individuais.

### Justificativa

Evita misturar ofertas e propriedade entre lojas.

### Consequências e limitações

Correspondência entre lojas precisa ser confiável; não presumir propriedade cruzada.

### Rastreabilidade

RN032–040; RF018–024. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-013"></a>

## ADR-013 — Testes automatizados e CI

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Alterações precisam ser verificáveis antes de integrar código.

### Decisão

Usar Vitest, testes unitários, integração e E2E, Oxlint, Prettier e GitHub Actions; banco de teste isolado.

### Justificativa

Reprodutibilidade e segurança contra regressões.

### Consequências e limitações

Meta de 80% de linhas no domínio e casos de uso; cobertura não substitui cenários relevantes. CI não implanta o bot.

### Rastreabilidade

RNF058–064; RNF043. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-014"></a>

## ADR-014 — Privacy by Design

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Identificadores e preferências são dados pessoais.

### Decisão

Minimizar dados; wishlist, biblioteca e preços-alvo privados; menções públicas somente com consentimento explícito, revogável a qualquer momento e independente de notifications_enabled. Suspender ao sair de todos os servidores autorizados, reter dados pessoais por sete dias e excluir após prazo ou mediante solicitação. Logs operacionais: 30 dias; histórico de notificações: 90 dias; deduplicação enquanto necessária, respeitando privacidade. Retenção operacional não pode impedir exclusão pessoal.

### Justificativa

Protege usuários e reduz dados desnecessários.

### Consequências e limitações

Preservar catálogo e histórico comercial não pessoal por tempo indeterminado. PD04/PD06 aprovadas; a futura representação de consentimento separado e a exclusão de vínculos pessoais em notificações/deduplicação exigem adequação física e testes. A necessidade de backup protegido continua administrativa.

### Rastreabilidade

RN065–072; RN102–120; RNF009–014. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-015"></a>

## ADR-015 — Simplicidade primeiro

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Complexidade antecipada prejudica manutenção e custo.

### Decisão

Aplicar KISS, YAGNI, DRY e SOLID de forma pragmática; criar abstrações e módulos quando necessários.

### Justificativa

Reduz código e dependências sem sacrificar clareza.

### Consequências e limitações

Reavaliar decisões com evidências reais; não implementar funcionalidades futuras nesta fase.

### Rastreabilidade

RNF037–045. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-016"></a>

## ADR-016 — Utilizar VARCHAR com CHECK em vez de ENUM nativo

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Estados de negócio podem evoluir ao longo das versões.

### Decisão

Representar estados persistidos com VARCHAR e constraints CHECK, alinhados aos tipos da aplicação.

### Justificativa

Facilita evolução por migrations e mantém validação no banco.

### Consequências e limitações

Alterações de estados exigem atualizar constraints e tipos conjuntamente.

### Rastreabilidade

RNF026; RNF044. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-017"></a>

## ADR-017 — Utilizar migrations como fonte oficial da estrutura do banco

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

SQL de referência não registra evolução operacional.

### Decisão

Versionar alterações via migrations TypeORM explícitas; schema app, role migrator separada, synchronize/dropSchema/migrationsRun desativados.

### Justificativa

Reprodutibilidade, auditoria e menor privilégio.

### Consequências e limitações

Validar em testes antes do desenvolvimento; conceder apenas privilégios necessários ao runtime; backup antes de mudanças reais.

### Rastreabilidade

RNF030–031; RNF044. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

---

<a id="adr-018"></a>

## ADR-018 — Utilizar catálogo sob demanda e preservar o histórico comercial

**Estado:** aceita no planejamento.

**Origem:** planejamento de 10/12/2026; síntese consolidada em 12/12/2026.

### Contexto

Monitorar catálogo completo desperdiça recursos.

### Decisão

Cadastrar produtos sob demanda; preservar histórico comercial indefinidamente, registrar mudanças e primeira observação após retomada; parar consultas sem interessados e fechar observação promocional com MONITORING_STOPPED, sem afirmar fim da oferta. Retomar com nova consulta e capacidade global disponível. PD07 permite inclusão com identidade comercial confirmada mesmo sem preço: informar indisponibilidade e consultar novamente nos ciclos posteriores. Bloquear identidade não confirmada e nunca presumir preço zero.

### Justificativa

Reduz chamadas e preserva informação útil.

### Consequências e limitações

Lacunas de observação não provam continuidade ou encerramento de promoções; distinguir DISCOUNT_ENDED de interrupção.

### Rastreabilidade

RNF078–080; RF047; RF052–055; RN124–RN132, confirmadas na revisão documental final. Referências aos documentos em `../requirements/`; vínculos indicativos, sujeitos à matriz de rastreabilidade.

## Aprovação complementar PD01–PD07

As sete decisões foram aprovadas pelo responsável em 13/12/2026 e refinam ADR-007, ADR-008, ADR-012, ADR-014 e ADR-018, sem criar outra arquitetura ou renumerar as 18 ADRs. Referências: RF091–RF092, RNF084, RN133–RN150. [Adequações físicas futuras](../database/database-model.md#adequações-físicas-futuras--não-implementadas) não representam implementação.
