<div align="center">
  <img src="Takamiya/MioTakamiya.jpg" alt="Mio Takamiya" width="150" />
  <h1>Takamiya</h1>
  <p><strong>Game Monitoring &amp; Discord Notifications</strong></p>
  <p>Seus jogos favoritos, as melhores oportunidades, diretamente no Discord.</p>
  <p>
    <a href="https://github.com/Xavees/Takamiya/actions/workflows/ci.yaml"><img src="https://github.com/Xavees/Takamiya/actions/workflows/ci.yaml/badge.svg?branch=main" alt="Foundation CI" /></a>
    <img src="https://img.shields.io/badge/status-em%20desenvolvimento-9370DB" alt="Em desenvolvimento" />
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="Licença MIT" /></a>
  </p>
  <p>
    <a href="#sobre">Sobre</a> ·
    <a href="#funcionalidades">Funcionalidades</a> ·
    <a href="#tecnologias">Tecnologias</a> ·
    <a href="#arquitetura">Arquitetura</a> ·
    <a href="#roadmap">Roadmap</a> ·
    <a href="#desenvolvimento-local">Desenvolvimento</a>
  </p>
</div>

---

## Sobre

<img align="right" src="Takamiya/Mio.jpg" alt="Mio" width="125" />

O **Takamiya** é um projeto open source de bot para Discord voltado ao monitoramento de jogos digitais. Seu objetivo é reunir preços, promoções, lançamentos e conteúdos adicionais em um único lugar, oferecendo notificações personalizadas de acordo com os interesses de cada jogador.

A proposta é começar pela Steam e expandir gradualmente para outras plataformas, mantendo uma arquitetura modular, segura e de baixo custo operacional.

A identidade visual do projeto é inspirada em *Date A Live*.

<br clear="all" />

> **Estado atual:** fundação técnica validada localmente e no GitHub Actions. O projeto encontra-se no marco `01.12.2 — PAUSE: Environment Ready`. As funcionalidades do bot ainda não estão disponíveis. A confirmação do backup externo permanece como pendência administrativa.

## Funcionalidades

Os recursos abaixo fazem parte do planejamento, não de uma versão já disponível.

<table>
  <tr>
    <td width="100" align="center"><img src="Takamiya/Reine.jpg" alt="Reine" width="85" /></td>
    <td><strong>Monitoramento de preços</strong><br />Acompanhar preços, descontos, histórico observado e metas de preço dos jogos desejados.</td>
  </tr>
  <tr>
    <td align="center"><img src="Takamiya/Shinjii.jpg" alt="Shinji" width="85" /></td>
    <td><strong>Wishlist e biblioteca</strong><br />Organizar interesses e jogos adquiridos, com integração de contas quando suportada pela plataforma.</td>
  </tr>
  <tr>
    <td align="center"><img src="Takamiya/Takamiya%20Mana.jpg" alt="Mana Takamiya" width="85" /></td>
    <td><strong>Notificações personalizadas</strong><br />Receber alertas no Discord sobre descontos relevantes, respeitando preferências e evitando notificações duplicadas.</td>
  </tr>
  <tr>
    <td align="center"><img src="Takamiya/TakamiyaReine.jpg" alt="Takamiya" width="85" /></td>
    <td><strong>DLCs e descoberta de jogos</strong><br />Acompanhar conteúdos adicionais, jogos gratuitos, demonstrações e lançamentos em versões futuras.</td>
  </tr>
</table>

### Plataformas

| Plataforma | Planejamento |
| --- | --- |
| Steam | Primeira integração prevista |
| Epic Games Store | Expansão prevista na v0.8 |
| PlayStation Store e Xbox | Possibilidades futuras, sujeitas à viabilidade técnica |

## Tecnologias

<div align="center">
  <img src="https://img.shields.io/badge/Node.js-24-339933?style=flat-square&amp;logo=nodedotjs&amp;logoColor=white" alt="Node.js 24" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&amp;logo=typescript&amp;logoColor=white" alt="TypeScript 5.9" />
  <img src="https://img.shields.io/badge/NestJS-11-E0234E?style=flat-square&amp;logo=nestjs&amp;logoColor=white" alt="NestJS 11" />
  <img src="https://img.shields.io/badge/PostgreSQL-18-4169E1?style=flat-square&amp;logo=postgresql&amp;logoColor=white" alt="PostgreSQL 18" />
  <img src="https://img.shields.io/badge/TypeORM-1.1.4-FE0803?style=flat-square" alt="TypeORM 1.1.4" />
  <img src="https://img.shields.io/badge/Zod-4-408AFF?style=flat-square" alt="Zod 4" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=flat-square&amp;logo=docker&amp;logoColor=white" alt="Docker" />
  <img src="https://img.shields.io/badge/Vitest-4-6E9F18?style=flat-square&amp;logo=vitest&amp;logoColor=white" alt="Vitest" />
  <img src="https://img.shields.io/badge/Oxlint-5252FF?style=flat-square" alt="Oxlint" />
  <img src="https://img.shields.io/badge/Prettier-F7B93E?style=flat-square&amp;logo=prettier&amp;logoColor=black" alt="Prettier" />
  <img src="https://img.shields.io/badge/GitHub%20Actions-2088FF?style=flat-square&amp;logo=githubactions&amp;logoColor=white" alt="GitHub Actions" />
</div>

| Área | Tecnologias |
| --- | --- |
| Aplicação | Node.js 24, TypeScript, NestJS Standalone |
| Persistência | PostgreSQL 18, TypeORM 1.1.4, pg |
| Configuração | Zod |
| Qualidade | Vitest, Coverage V8, Oxlint, Prettier |
| Infraestrutura | Docker, Docker Compose, Dev Containers |
| Integração contínua | GitHub Actions |
| Integração Discord (planejada) | Discord.js |

## Arquitetura

O Takamiya adota um **monólito modular com Clean Architecture pragmática**, separando responsabilidades sem introduzir a complexidade de microserviços ou infraestrutura de mensageria desnecessária.

- NestJS Standalone, sem servidor HTTP nesta fase.
- TypeScript em modo estrito e módulos ESM.
- PostgreSQL com ambientes de desenvolvimento, testes e produção separados.
- Migrations explícitas e usuários de banco com privilégios mínimos.
- Monitoramento centralizado e comunicação direta entre módulos, conforme o planejamento.
- Objetivo de custo mensal zero, sujeito à validação da hospedagem.

### Visão planejada do sistema

```mermaid
flowchart LR
    U[Jogador] --> D[Discord]
    D <--> B[Takamiya]
    B --> P[(PostgreSQL)]
    B <--> S[Steam]
    B -. Integração futura .-> E[Epic Games]
```

### Estrutura do repositório

```text
Takamiya/
├── .devcontainer/          # Ambiente de desenvolvimento
├── .github/workflows/      # Integração contínua
├── docs/                  # Documentação técnica
├── scripts/               # Automação e ferramentas
├── src/
│   ├── config/            # Validação de ambiente
│   ├── infrastructure/    # Infraestrutura e persistência
│   ├── modules/           # Futuros módulos de negócio
│   ├── shared/            # Recursos compartilhados
│   ├── app.module.ts
│   ├── bootstrap.ts
│   └── main.ts
├── test/                  # Testes unitários, integração e E2E
├── Takamiya/              # Imagens do README
├── Dockerfile
├── compose.yaml
└── compose.production.yaml
```

## Roadmap

| Marco | Objetivo | Estado |
| --- | --- | --- |
| Environment Setup | Fundação técnica e CI | Validado tecnicamente |
| v0.1.0 — Foundation | Discord, comandos iniciais, usuários e servidores | Planejado |
| v0.2.0 — Steam Integration | Catálogo, preços e promoções | Planejado |
| v0.3.0 — Wishlist & Alerts | Listas de desejos e alertas — MVP | Planejado |
| v0.4.0 — Accounts & Library | Contas e biblioteca de jogos | Planejado |
| v0.5.0 — DLC Monitoring | Monitoramento de DLCs | Planejado |
| v0.6.0 — Discovery | Descoberta, gratuitos e lançamentos | Planejado |
| v0.7.0 — Price Intelligence | Inteligência de preços | Planejado |
| v0.8.0 — Epic Games | Nova loja | Planejado |
| v0.9.0 — Stabilization | Estabilização e otimização | Planejado |
| v1.0.0 — Stable Release | Primeira versão estável | Planejado |

## Desenvolvimento local

### Pré-requisitos

- Git
- Docker com Docker Compose
- Visual Studio Code com a extensão Dev Containers

```bash
git clone https://github.com/Xavees/Takamiya.git
cd Takamiya
```

1. Crie o arquivo `.env` a partir de `.env.example` e configure credenciais locais exclusivas.
2. Consulte o [guia de ambiente](docs/infrastructure/environment.md) e a [configuração dos bancos](docs/database/environments.md) antes de inicializar os serviços.
3. Abra o projeto no VS Code e execute `Dev Containers: Reopen in Container`.
4. No terminal do DevContainer, execute:

```bash
npm ci
npm run check
```

Para iniciar a aplicação, após configurar e validar o PostgreSQL de desenvolvimento:

```bash
npm run build
npm start
```

A aplicação atual contém apenas a infraestrutura inicial. Ainda não há bot Discord funcional ou link de convite.

### Comandos úteis

| Comando | Finalidade |
| --- | --- |
| `npm run start:dev` | Desenvolvimento com recompilação automática |
| `npm run lint` | Análise estática |
| `npm run typecheck` | Verificação de tipos |
| `npm run format:check` | Validação de formatação |
| `npm test` | Testes unitários |
| `npm run test:cov` | Cobertura de testes |
| `npm run test:integration` | Testes de integração |
| `npm run test:e2e` | Testes de ponta a ponta |
| `npm run test:all` | Todas as suítes |
| `npm run check` | Validação da qualidade e build |

Os testes de integração e E2E exigem o banco descartável `db-test` e a configuração `.env.test`. Consulte o [roteiro operacional](docs/database/operational-validation.md). Nunca utilize credenciais de produção nos testes.

## Qualidade e segurança

A fundação técnica foi validada com **32 testes locais aprovados** (29 unitários, 2 de integração e 1 E2E). A primeira execução da [Foundation CI](https://github.com/Xavees/Takamiya/actions/runs/49016534493) também foi aprovada. As auditorias npm realizadas nessa etapa não reportaram vulnerabilidades; isso não representa garantia permanente de segurança.

## Documentação

| Documento | Conteúdo |
| --- | --- |
| [Índice técnico](docs/README.md) | Navegação da documentação |
| [Estrutura do projeto](docs/architecture/project-structure.md) | Organização arquitetural |
| [ADR](docs/adr/0001-environment-and-persistence.md) | Decisões de ambiente e persistência |
| [Ambientes de banco](docs/database/environments.md) | Separação e privilégios |
| [Estratégia de testes](docs/testing/strategy.md) | Qualidade de software |
| [Progresso](docs/roadmap/progress.md) | Acompanhamento do desenvolvimento |
| [Environment Ready](docs/roadmap/environment-ready.md) | Marco de configuração técnica |

## Contribuições

Sugestões e relatos de problemas podem ser enviados pelas [Issues](https://github.com/Xavees/Takamiya/issues). O projeto está em desenvolvimento inicial; alterações devem respeitar as decisões arquiteturais e passar pelas verificações de qualidade.

## Autor

**Luis Fernando Almeida de Oliveira — Xavees**

[GitHub](https://github.com/Xavees) · [Portfólio](https://xaveesportifolio.vercel.app)

## Licença e identidade visual

O código do projeto é disponibilizado sob a [licença MIT](LICENSE).

As imagens e personagens de *Date A Live* são referências à obra original e pertencem aos respectivos titulares de direitos. Não são abrangidos pela licença MIT do código. Takamiya é um projeto independente, sem associação oficial com a franquia, Discord ou as lojas mencionadas. A utilização das imagens está sujeita às permissões dos titulares.

---

<div align="center">
  <strong>Takamiya</strong><br />
  <sub>Desenvolvido por Xavees · 2026</sub>
</div>
