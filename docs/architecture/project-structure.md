# Estrutura do projeto Takamiya

Etapa **01.4 — Organização da estrutura de diretórios**.

O projeto utiliza monólito modular e Clean Architecture pragmática: um único
processo NestJS Standalone, sem servidor HTTP, com limites de responsabilidade
claros e comunicação interna direta. Esta organização reserva os espaços de
trabalho; não implementa funcionalidades, módulos de negócio ou integrações.

O marco **01.12.2 — PAUSE: Environment Ready** permanece obrigatório. A criação
dos diretórios não autoriza avançar para as próximas etapas do roadmap.

## Responsabilidades

| Diretório                                | Responsabilidade                                                                                                                   |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `.github/workflows`                      | Pipeline técnica de CI; execução remota e instalação do lockfile ainda pendentes.                                                  |
| `.devcontainer`                          | Configuração do ambiente VS Code e verificação das ferramentas de desenvolvimento.                                                 |
| `docs`                                   | Documentação consolidada, incluindo os relatórios existentes `FOUNDATION.md` e `FOUNDATION_REVIEW.md`, preservados em seus locais. |
| `docs/requirements`                      | Requisitos funcionais, não funcionais, regras e critérios de aceite.                                                               |
| `docs/architecture`                      | Visão arquitetural, limites dos módulos e organização do código.                                                                   |
| `docs/adr`                               | Registros de decisões arquiteturais, contexto, alternativas e consequências.                                                       |
| `docs/database`                          | Documentação da modelagem, dicionário de dados e orientações sobre persistência. Não é o local das migrations executáveis.         |
| `docs/diagrams`                          | Fontes e arquivos dos diagramas do projeto.                                                                                        |
| `docs/testing`                           | Estratégia de testes, cenários, critérios e evidências de validação.                                                               |
| `docs/infrastructure`                    | Orientações sobre Docker, DevContainer, execução e futura implantação.                                                             |
| `docs/roadmap`                           | Etapas, dependências, marcos de pausa e critérios para avanço.                                                                     |
| `src`                                    | Código da aplicação; mantém `main.ts`, `bootstrap.ts` e `app.module.ts` existentes.                                                |
| `src/config`                             | Validação centralizada e tipada de ambiente com Zod, sem credenciais embutidas.                                                    |
| `src/shared`                             | Código efetivamente compartilhado por mais de um módulo. Não antecipa classes base, contratos ou utilitários genéricos.            |
| `src/infrastructure`                     | Integrações técnicas transversais da aplicação, quando necessárias.                                                                |
| `src/infrastructure/database`            | DataSource ESM e integração TypeORM, sem entidades ou regras de negócio.                                                           |
| `src/infrastructure/database/migrations` | Futuras migrations versionadas, executadas explicitamente; nenhuma migration de negócio foi criada.                                |
| `src/modules`                            | Futuros módulos de negócio, criados apenas quando houver necessidade e autorização.                                                |
| `test`                                   | Testes da fundação existentes e organização das futuras suítes. Nenhum teste atual foi movido.                                     |
| `test/fixtures`                          | Módulos, providers e recursos artificiais exclusivos dos testes existentes.                                                        |
| `test/integration`                       | Testes reais de conexão PostgreSQL, isolamento e privilégios, sem operações destrutivas.                                           |
| `test/e2e`                               | Ciclo técnico do contexto Nest e conexão PostgreSQL; sem servidor HTTP ou fluxos de negócio.                                       |
| `test/helpers`                           | Apoios reutilizados pelas suítes quando houver uso concreto.                                                                       |
| `scripts`                                | Ferramentas de manutenção e desenvolvimento; preserva `clean-dist.mjs`.                                                            |

Os arquivos Docker, Compose, TypeScript, npm e das ferramentas de qualidade
permanecem na raiz. `dist` e `node_modules` são diretórios gerados, ignorados pelo
Git e não fazem parte da estrutura de código versionada.

## Camadas dos futuros módulos

Cada módulo em `src/modules` poderá adotar as camadas abaixo conforme sua
complexidade. **Essas subdivisões não foram criadas nesta etapa.**

| Camada opcional  | Responsabilidade                                                                      |
| ---------------- | ------------------------------------------------------------------------------------- |
| `domain`         | Regras e conceitos próprios do negócio, independentes de detalhes de infraestrutura.  |
| `application`    | Casos de uso e coordenação das regras e operações do módulo.                          |
| `infrastructure` | Implementações técnicas e adaptadores específicos do módulo.                          |
| `presentation`   | Entradas e saídas do módulo, como futuros handlers/comandos Discord, sem exigir HTTP. |

As dependências devem proteger as regras de negócio dos detalhes externos. As
camadas não são obrigatórias por convenção: não se criam diretórios, interfaces,
repositories ou abstrações sem uso concreto. Código específico de um módulo
permanece nele; somente responsabilidades transversais justificam infraestrutura
na raiz de `src` ou código em `shared`. Não há Event Bus interno ou microserviços.

## Versionamento e preservação

`.gitkeep` é apenas uma convenção para permitir versionar uma pasta vazia; não é
necessário em pastas que já contenham arquivos ou subdiretórios versionáveis.
Ao adicionar o primeiro conteúdo real a uma pasta, seu `.gitkeep` poderá ser
removido na mesma alteração, sem necessidade de placeholders nos diretórios pais.

Nenhum documento consolidado, teste, configuração ou script existente foi movido
ou excluído. Esta etapa não instala dependências, altera banco ou volumes, cria
workflows, executa migrations, realiza commit ou push.

## Validação

O comando de verificação desta organização é `npm run check`, que executa lint,
tipagem, testes da fundação, limpeza e compilação de `dist` e verificação de
formatação. Não requer iniciar banco ou containers. A limpeza faz parte do build
já configurado e permanece restrita a `dist`.

## Atualização das etapas 01.8–01.12

O inventário acima inclui a infraestrutura preparada nesta revisão. Zod e TypeORM estão instalados e a configuração técnica está concluída e validada; Foundation CI #5 aprovado conforme confirmação do responsável. O planejamento está documentado. Entidades TypeORM e migrations de negócio ainda não foram implementadas; as tabelas serão criadas progressivamente nos respectivos módulos. A próxima etapa é 01.13 — Discord Developer Portal, dependente de autorização explícita. Consulte [prontidão](../roadmap/environment-ready.md). PAUSE — Environment Ready preservada.
