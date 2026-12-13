# 01.12.2 — PAUSE: Environment Ready

## Encerramento das decisões complementares — 13/12/2026

**PD01–PD07 resolvidas e aprovadas. Planejamento: 92 RF, 84 RNF, 150 RN, 18 ADRs e 12 diagramas.** A [revisão documental encerrada](documentation-review.md) registra os acréscimos sequenciais e a [matriz](../requirements/traceability-matrix.md) mantém a rastreabilidade individual. Consentimento, reserva/recuperação e expurgo exigem adequações físicas futuras: não foram implementados nem alteraram o DDL. Não há novas decisões de negócio abertas entre PD01–PD07.

Configuração técnica concluída e validada; Foundation CI #5 aprovado conforme evidência anterior. Esses resultados não certificam as novas regras em código. **PAUSE — Environment Ready preservada.** Próxima etapa: **01.13 — Discord Developer Portal**, somente mediante autorização explícita. Backup externo protegido: confirmação administrativa pendente. A05 adiado até a primeira release. Sem entidades, migrations, SQL, dependências/infraestrutura/volumes alterados, commit ou push nesta atualização.

### Histórico anterior ao encerramento das PD

Menções abaixo a sete questões ainda abertas ou a 90 RF/83 RNF/132 RN são históricas e foram superadas pelas decisões aprovadas acima.

## Revisão documental final — 13/12/2026

**Configuração técnica concluída e validada. Foundation CI #5 aprovado, conforme confirmação do responsável. Planejamento documentado; PAUSE — Environment Ready preservada.**

As 90 RF, 83 RNF, 132 RN, 18 ADRs de planejamento, os modelos conceitual/lógico/físico, 12 diagramas e a matriz foram conferidos documentalmente. RN121–RN132 adotam a redação de referência fornecida pelo responsável, como consolidação de planejamento, sem alegação de transcrição literal. As pendências que exigem decisão estão no [relatório de revisão](documentation-review.md).

Entidades TypeORM e migrations de negócio **ainda não foram implementadas**. As 12 tabelas serão implementadas progressivamente nos respectivos módulos, mediante autorização. O [SQL versionado](../database/takamiya-schema-mvp.sql) é referência de modelagem; não foi executado. A próxima etapa de desenvolvimento é **01.13 — Discord Developer Portal**, não iniciada nesta revisão e dependente de autorização explícita.

Evidências anteriores de 32 testes e auditorias sem vulnerabilidades são preservadas como histórico. Nesta sessão Windows, npm run check passou pelo lint e falhou no typecheck por pacotes ausentes no node_modules local; não se declara aprovação de um novo check documental. Não houve instalação, alteração de infraestrutura, SQL, mudança em dados/volumes, commit ou push. Confirmação do backup externo protegido segue pendência administrativa. A05 permanece adiado até a primeira release.

## Histórico anterior à revisão documental final

Registros do CI #1 e avaliações anteriores são históricos; o estado mais recente informado pelo responsável é Foundation CI #5 aprovado. Procedimentos anteriores não autorizam repetir configurações nem aplicar o SQL de referência.

## Encerramento formal — 12/12/2026

**READY — configuração técnica concluída. Marco 01.12.2 — PAUSE: Environment Ready.**
O responsável determinou o encerramento da fase técnica com as evidências finais
abaixo. A etapa 01.13 permanece não iniciada e exige autorização explícita própria.

| Evidência           | Resultado e origem                                                                                       |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| Commit da fundação  | 88ed036d9128bfcfa84bd2f6b26f5db763224754, confirmado no Git local                                        |
| Mensagem            | chore: consolidate technical foundation, confirmada no Git local                                         |
| GitHub Actions      | Foundation CI #1 aprovado, 19 etapas concluídas, conforme confirmação do responsável                     |
| Run                 | [49016534493](https://github.com/Xavees/Takamiya/actions/runs/49016534493)                               |
| Testes locais       | 32 aprovados: 29 unitários, 2 integração e 1 E2E                                                         |
| Qualidade           | npm run check aprovado; auditorias realizadas sem vulnerabilidades reportadas                            |
| PostgreSQL/TypeORM  | PostgreSQL 18.7, autenticação/privilégios, isolamento dos testes, encerramento e TypeORM 1.1.4 validados |
| Docker/DevContainer | Validados; build da imagem de produção aprovado em 22,3 segundos                                         |

O commit e as imagens versionadas foram conferidos nesta sessão. A página do run
não pôde ser consultada pela ferramenta web desta sessão; aprovação e quantidade
de etapas são registradas como evidência confirmada pelo responsável. Não houve
nova execução de testes, auditorias, SQL, builds ou operações de banco.

As credenciais anteriormente exibidas eram **fictícias**, conforme esclarecimento
do responsável. A pendência de rotação por aquela exposição está encerrada; não
houve alteração de credenciais. A pasta Takamiya contém imagens destinadas ao
README, corretamente versionadas; não é duplicação do projeto e não há pendência
para excluí-la ou retirá-la do Git. Não foi feita alteração técnica nessa pasta.

**Pendência administrativa:** confirmar evidência da cópia externa protegida do
backup. Não foi apresentada confirmação suficiente no material analisado; não
se declara inexistência do backup. Registrar futuramente a confirmação sem
expor credenciais ou localização sensível. Essa pendência permanece acompanhada
separadamente e não reabre a fase de configuração técnica encerrada.

A01–A04 concluídos. **A05 adiado até a preparação da primeira release.** Nenhuma
migration de negócio existe ou foi executada. Não foi implementada funcionalidade,
instalada dependência ou alterada configuração técnica nesta atualização.
Sem commit ou push automático. O encerramento da fundação não autoriza 01.13.

## Histórico preservado — estados anteriores superados

As seções abaixo registram avaliações anteriores. Menções a NOT READY, CI remoto
pendente, rotação por exposição, imagens fora do staging ou aceite técnico pendente
foram superadas pelo encerramento acima. Comandos de preparação/publicação ficam
como histórico; não representam instrução para repetir o commit já realizado.
A confirmação administrativa do backup externo continua pendente.

## Estado atual consolidado — evidências confirmadas em 12/12/2026

**32 testes aprovados** (29 unitários + 2 integração + 1 E2E), check aprovado,
TypeORM 1.1.4 instalado e auditorias npm sem vulnerabilidades reportadas.
PostgreSQL 18.7, volume persistente de desenvolvimento, ausência de portas
publicadas, takamiya_dev/schema app, roles e privilégios planejados foram
validados pelo responsável. Autenticação das quatro roles de desenvolvimento e
testes aprovada; db-test healthy com tmpfs e init somente leitura. Zero conexões
remanescentes do runtime de testes em pg_stat_activity. Build Docker de produção
aprovado em 22,3 segundos. São evidências fornecidas pelo responsável, não novas
execuções nesta consolidação. Os bloqueios operacionais anteriores estão resolvidos.

**Aceite definitivo: NOT READY — PAUSE 01.12.2.** Permanecem: substituição das
credenciais anteriormente expostas, confirmação da cópia externa protegida do
backup, GitHub Actions bem-sucedido e autorização do responsável. A05 adiado até
primeira release. Não existem nem foram executadas migrations de negócio.
Não avançar para 01.13. Nesta consolidação não houve SQL, alteração de bancos,
volumes ou credenciais, instalação de dependências, commit ou push.

Detalhes, revisão da pipeline, investigação da pasta de imagens e checklist:
[Consolidação final](foundation-final-consolidation.md).

## Histórico e procedimento anterior

Os estados e pontos de parada abaixo refletem revisões anteriores. Bloqueios de
instalação, check, autenticação, testes com banco e build de produção já foram
superados pelas evidências acima; não representam pendências atuais. Comandos
operacionais anteriores ficam somente como referência: não repetir configurações
ou operações administrativas já concluídas.

## Tentativa operacional autorizada — resultado real

O responsável autorizou inventário, SQL exclusivamente de leitura no desenvolvimento,
bootstrap do cluster descartável db-test após confirmar seu isolamento, autenticação
de suas roles, integração/E2E e verificação do encerramento das conexões.
A autorização permanece válida nesse escopo; não aguarda nova confirmação.

`docker context show` retornou desktop-linux. As chamadas `docker compose -f
compose.yaml ps -a` e `docker ps -a` falharam com permission denied no pipe
Docker Desktop Linux Engine. Assim, projeto e identidades reais não puderam ser
confirmados. Não houve SQL, inicialização de cluster, geração de credenciais,
execução de testes com banco ou mudanças em volumes/configurações/dependências.

O [roteiro operacional](../database/operational-validation.md) contém a sequência
manual atualizada para Windows/DevContainer. DDL no desenvolvimento continua
pendente de inventário, plano específico com SQL, impactos, backup e recuperação,
e autorização separada. Não é possível concluir que o volume necessita de mudanças
antes do inventário. As aprovações anteriores de TypeORM/check/unidade/auditorias
permanecem válidas. Esta tentativa não produziu novas evidências de banco.

**NOT READY — PAUSE 01.12.2 preservada.** Bloqueio atual desta execução: acesso ao
Docker Engine; não ausência de autorização para as operações permitidas. Sem
operações de produção, migrations, commit, push ou avanço para 01.13.

## Estado consolidado — revisão operacional de 12/12/2026

Fonte mais recente: [report-typeorm-validation.md](report-typeorm-validation.md).
TypeORM **1.1.4 instalado e registrado no lockfile**, 29 testes unitários aprovados,
cobertura gerada, npm run check aprovado e npm audit / npm audit --omit=dev com
zero vulnerabilidades, conforme evidências do responsável no DevContainer.
Os avisos de módulos do editor foram resolvidos. Instalação, resolução de pacotes,
check e auditorias **não são mais bloqueios atuais**. Resultados de tentativas
anteriores no Windows ficam somente como histórico, sem invalidar o container.

A revisão estática de Compose, bootstrap de clusters, Zod, DataSource, módulo
Nest, CLI e testes preservou PostgreSQL 18, roles separadas e as quatro flags
synchronize/dropSchema/migrationsRun/installExtensions em false. O roteiro
[Validação operacional](../database/operational-validation.md) contém comandos
sequenciais, resultados esperados, configuração dos arquivos locais e pontos
explícitos de autorização. O volume existente não reaplica o entrypoint: somente
um inventário autorizado poderá determinar os ajustes necessários nas roles,
banco, schema, privilégios e autenticação. Não há autorização para aplicar DDL.

Pendências atuais: inventário SQL autorizado; preparação administrativa autorizada
somente do cluster descartável; autenticação de runtime/migrator; execução dos
2 testes de integração e 1 E2E; evidência de liberação das conexões. Build da imagem
de produção e CI remoto permanecem pendentes, fora desta revisão de banco.
O healthcheck não comprova autenticação. Testes com banco executam SQL, mesmo
somente de leitura. A CLI de migrations não foi usada como inspeção inofensiva.

Nesta revisão foram lidos arquivos e fontes oficiais e atualizados documentos;
não houve execução de SQL, migrations, testes com banco, Docker up ou mudanças
em configurações, dependências, credenciais e volumes. Não foram repetidas
instalações ou validações já aprovadas. A formatação dos documentos alterados
foi verificada separadamente; isso não representa validação operacional.

**NOT READY — 01.12.2: PAUSE: Environment Ready.** A01–A04 concluídos;
A05 adiado até a primeira release. Não avançar para 01.13. Sem commit ou push.

## Histórico das revisões anteriores

As seções abaixo registram o estado no momento das tentativas anteriores.
Menções a pacotes ausentes, TypeORM 0.3.31 ou check/auditorias bloqueados foram
superadas pela evidência mais recente acima; não são o estado atual.

## Revisão mais recente — atualização planejada para TypeORM 1.1.4

A instalação anterior foi concluída pelo responsável no DevContainer: o lockfile
agora registra TypeORM 0.3.31 e suas transitivas. Esta sessão Windows não compartilha
o volume node_modules Linux. Os resultados históricos abaixo devem ser lidos no
contexto da execução que os produziu, sem confundi-los com o estado do container.

Após os três alertas moderados relatados, foi revisado o guia oficial 0.3 → 1.x.
O manifesto declara 1.1.4; o padrão de migrations foi normalizado para Windows/Linux
e há uma nova verificação unitária. Nest 11, adaptador 11.0.3, pg, TypeScript 5.9,
DataSource, flags de segurança, CLI, bancos e roles foram preservados.

A tentativa normal de instalação falhou por DNS. O lockfile não foi alterado e
continua em 0.3.31; não foi declarado que os alertas desapareceram. check/cobertura
e os dois audits foram tentados, mas não puderam aprovar a nova versão. A resolução
real dos peers e a compatibilidade de tipos/CLI continuam pendentes. Sem force,
legacy-peer-deps, overrides, SQL, migrations, commit ou push.

O relatório e os comandos exatos sem banco estão em
[Atualização do TypeORM](../infrastructure/typeorm-1-upgrade.md). As referências a 0.3.31 e ao lockfile anterior
nas seções antigas são históricas. O hash preservado nesta revisão é
BAC23537686DC59968E432CC9184690FA5FF9DBDD4D0D11E90011EDB89805504.

Mantido **NOT READY — 01.12.2: PAUSE: Environment Ready**. Não avançar para 01.13.

Data: 12/12/2026. **Classificação: NOT READY.**

## Parecer

Os arquivos das etapas autorizadas foram preparados, mas não há evidência para
aprovar a fundação completa. A sessão não resolve registry.npmjs.org e não possui
acesso ao Docker Engine. Zod, TypeORM, integração Nest, pg e provider de cobertura
não estão instalados. package.json foi atualizado com as dependências pretendidas,
mas package-lock.json continua com a resolução anterior. **Esse descompasso é um
bloqueio conhecido para npm ci e para a pipeline, não uma instalação concluída.**

O código novo foi formatado e passou pelo lint, mas não foi validado por tipagem
ou execução com os novos pacotes. Não houve stub de pacotes, fabricação de
lockfile, download alternativo para contornar a rede ou tentativa de elevar o
acesso ao Docker. A correção exige instalação normal no terminal autorizado.

## Etapas e arquivos

| Área                        | Arquivos criados/modificados                                                                                                                                                                                                                                                             |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ambiente                    | src/config/environment.ts; .env.example; novo .env.test.example; .gitignore para permitir esse exemplo sem permitir .env.test                                                                                                                                                            |
| Composição Nest             | src/app.module.ts; src/bootstrap.ts; src/main.ts                                                                                                                                                                                                                                         |
| PostgreSQL/TypeORM          | src/infrastructure/database/database-options.ts, database.module.ts e data-source.ts                                                                                                                                                                                                     |
| Migrations                  | scripts/migrations.mjs; scripts/database-tests.mjs; pasta de migrations continua vazia e versionada, sem negócio                                                                                                                                                                         |
| Bootstrap de clusters novos | scripts/database/initialize-new-cluster.sh; compose.yaml; compose.production.yaml                                                                                                                                                                                                        |
| Testes                      | test/database-test-runner.test.ts; test/environment.test.ts; database-options.test.ts; test-database-guard.test.ts; helpers/environment.ts e test-database.ts; integration/database.test.ts; e2e/application.test.ts; ajuste de bootstrap.test.ts e da mensagem esperada em main.test.ts |
| Ferramentas                 | package.json; tsconfig.json; tsconfig.build.json com noEmitOnError; vitest.config.ts; novas configurações integration/e2e                                                                                                                                                                |
| CI                          | .github/workflows/ci.yaml                                                                                                                                                                                                                                                                |
| Documentação                | docs/README.md; requisitos/status; arquitetura; ADR; database/environments; testing/strategy; infrastructure/environment; roadmap/progress e este relatório; atualização de FOUNDATION e FOUNDATION_REVIEW                                                                               |
| Preservados                 | README, LICENSE, .env real, lockfile anterior, volumes, modelagem e testes de limpeza/fixtures existentes                                                                                                                                                                                |

Não foram criadas as subdivisões domain/application/infrastructure/presentation
dos futuros módulos de negócio. Placeholders .gitkeep são removidos apenas de
pastas que passaram a conter documentação ou código real.

## Dependências declaradas — instalação pendente

| Dependência         | Versão pretendida | Justificativa                                                                     |
| ------------------- | ----------------- | --------------------------------------------------------------------------------- |
| zod                 | 4.6.7             | Validação centralizada e inferência de configuração                               |
| typeorm             | 0.3.31            | ORM e infraestrutura de migrations na linha estável 0.3, sem entidades nesta fase |
| @nestjs/typeorm     | 11.0.3            | Integração/lifecycle com Nest 11                                                  |
| pg                  | 8.23.1            | Driver PostgreSQL                                                                 |
| @vitest/coverage-v8 | 4.1.12            | Cobertura compatível exatamente com Vitest 4.1.12 já instalado                    |

Vitest foi fixado em 4.1.12 no manifesto para manter o provider em sincronia.
As versões foram escolhidas com referências oficiais, mas a resolução completa
de peers e transitivas deve ser feita pelo npm. Não use --force para ignorar
eventuais conflitos. Nenhum pacote novo foi efetivamente instalado nesta sessão.
Não foram adicionados dotenv, @nestjs/config, Discord.js, ts-node ou transpilers
como dependências diretas. TypeORM pode trazer suas próprias transitivas; isso
deverá ser verificado no lockfile real quando for gerado.

O SHA-256 do lockfile preservado é
6FABC0736FB70622D1781C01BBCEF6BC3F2FDE5FFBEA215DF85F5A94D3162F7F.

## Decisões técnicas

- NODE_ENV obrigatório e bancos/roles fixos por ambiente, sem fallback para admin.
- Validação Zod antes do contexto/conexão. Erros são genéricos, sem valores ou
  objeto ZodError. O main registra apenas Takamiya failed to start. e saída 1.
- Configuração runtime não contém credenciais administrativas/de migrations.
- Cliente runtime com CONNECT/USAGE, sem CREATE no schema; migrator é dono do
  schema app, sem privilégios administrativos de cluster. Grants por tabela serão
  definidos apenas quando migrations de negócio forem autorizadas.
- synchronize:false, dropSchema:false, migrationsRun:false, installExtensions:false.
- Migrations TypeScript são compiladas antes de uso pela CLI ESM; execução sempre
  explícita com credenciais próprias. Nenhuma migration foi criada ou executada.
- Pool de duas conexões por padrão, máximo cinco; testes com uma. Sem novos
  serviços além do PostgreSQL de testes isolado e efêmero no profile test.
- Produção continua sem usuário root de aplicação, sem ferramentas do estágio
  development, sem portas publicadas e com rotação de logs/restrições preservadas.
- CI usa permissões mínimas, npm ci, Node 24/npm 11 e senhas sintéticas apenas no
  serviço descartável de testes. O job e o banco usam rede interna, sem publicação de portas ou socket Docker. Sem deploy ou credenciais Discord.
- A05 continua adiada para a primeira release. Custos e quotas da futura
  hospedagem não foram definidos; nenhum serviço pago foi provisionado.

## Resultados reais

| Verificação                                       | Resultado desta sessão                                                                                                        |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| npm view / npm install de runtime e cobertura     | Falharam: ENOTFOUND registry.npmjs.org; sem pacote disponível em cache                                                        |
| npm run lint                                      | Aprovado após as alterações                                                                                                   |
| npm run typecheck                                 | Falhou: módulos novos ausentes; inclui erro de inferência em cascata pela ausência de Zod                                     |
| npm run check                                     | Falhou em typecheck; não chegou a aprovar os demais passos                                                                    |
| npm run test:all                                  | Falhou na unidade por imports ausentes; integração/E2E não executados por essa cadeia                                         |
| Unidade independente main + limpeza + executor    | 7 testes aprovados e 1 skip por EPERM de junction no Windows                                                                  |
| Novas suítes de configuração/TypeORM/guards       | Sem aprovação: coleta bloqueada pelos imports novos não instalados                                                            |
| npm run test:integration, executado separadamente | Inicialmente falhou por TypeORM ausente; após correção do executor, recusou configuração de testes ausente; nenhuma aprovação |
| npm run test:e2e, executado separadamente         | Inicialmente falhou por TypeORM ausente; após correção do executor, recusou configuração de testes ausente; nenhuma aprovação |
| npm run test:cov                                  | Falhou: provider @vitest/coverage-v8 não encontrado; nenhuma porcentagem gerada                                               |
| npm run build                                     | Falhou pela ausência dos módulos. noEmitOnError impede aprovar um artefato parcial                                            |
| Inicialização/encerramento compilados atualizados | Pendentes de build válido e banco configurado; resultados anteriores não validam a nova integração                            |
| Validação Zod em execução                         | Testes escritos, mas não executados por pacote ausente                                                                        |
| PostgreSQL/auth/privilégios                       | Não confirmados; tentativa de pg_isready via Compose bloqueada pelo Engine                                                    |
| Ferramentas no DevContainer                       | Tentativa de leitura bloqueada por permission denied do Docker                                                                |
| Compose development/profile test e production     | config --quiet aprovado para ambos                                                                                            |
| Imagem de produção                                | Build tentado; acesso negado no lock de buildx                                                                                |
| npm audit                                         | Falhou por DNS; não há parecer de ausência de vulnerabilidades                                                                |
| Pipeline GitHub Actions                           | Sintaxe YAML/inspeção estática; não executada no GitHub, npm ci ainda bloqueado pelo lockfile                                 |
| Segurança estática                                | Sem 5432 publicada nos Compose; secrets fora dos exemplos; flags destrutivas desabilitadas                                    |

## Comandos manuais e critérios de aceite

### 1. Instalação no DevContainer existente com acesso à rede

Antes de reconstruir, resolva o lockfile no terminal já acessível:

```sh
npm install
npm ls --depth=0
npm ci
npm run check
npm run test:cov
npm audit
```

Revisar o lockfile gerado e corrigir qualquer erro real de peer/tipagem/testes.
Não fabricar o arquivo, não desabilitar engines e não interpretar lint isolado
como aprovação completa. A reconstrução agora executaria npm ci e falharia com o
lockfile antigo. Não execute migrations para tentar resolver uma falha de instalação.

### 2. Aprovar o plano dos bancos existentes

O cluster existente não foi alterado e pode ainda não possuir takamiya_dev e as
roles limitadas. É necessária autorização administrativa específica para preparar
um plano seguro, com backup e inventário, conforme
[environments.md](../database/environments.md). Não execute o script de cluster
novo contra o volume existente e não remova o volume para contornar a pendência.

### 3. Testes reais no serviço descartável novo

Preencha as senhas de teste no .env e configure .env.test usando o exemplo, sem
copiar valores administrativos/de produção. No host com Docker:

```sh
docker compose -f compose.yaml --profile test up -d db-test
```

Depois, dentro do DevContainer com DB_HOST=db-test em .env.test:

```sh
npm run test:all
npm run test:cov
```

Devem passar os testes implementados de conexão, identidade, privilégios e
fechamento do DataSource. O cenário de symlink/junction deve ser exercitado no
Linux. Não há suíte vazia ou flag passWithNoTests para esconder ausência de testes.

### 4. Runtime e imagem

Depois de instalar e aprovar as contas/bancos:

```sh
docker compose -f compose.yaml config --quiet
docker compose -f compose.production.yaml config --quiet
docker compose -f compose.production.yaml build app
```

No DevContainer, usando configuração runtime válida de desenvolvimento:

```sh
npm run build
npm start
```

Confirmar conexão/encerramento e SIGTERM no Linux, sem executar CLI de migrations.
Para teste negativo, usar um processo com configuração inválida e confirmar saída
não zero e mensagem genérica, sem expor senhas. Confirmar também os builds
ARM64/AMD64 quando houver builder apropriado, sem alterar os volumes existentes.

### 5. Pipeline e parada

Após revisão humana e versionamento manual autorizado, a pipeline deverá executar
no GitHub usando o lockfile atualizado. Nenhum commit/push foi feito nesta tarefa.
Confirmar também os dados ainda ausentes em requirements e database antes de
considerar funcionalidades. Não há aceite implícito por concluir os comandos.

## Conclusão obrigatória

O repositório foi preparado, mas **não está validado nem pronto para implantação**.
Não avance para 01.13. O marco **01.12.2 — PAUSE: Environment Ready** está ativo,
com classificação **NOT READY**, até resolução dos bloqueios e autorização
explícita do responsável. Nenhum dado, credencial real ou volume foi modificado.

## Referências oficiais usadas para a seleção

- [Zod](https://zod.dev/)
- [Releases TypeORM](https://github.com/typeorm/typeorm/releases)
- [Releases da integração Nest](https://github.com/nestjs/typeorm/releases)
- [Pacote pg](https://www.npmjs.com/package/pg)
- [Vitest Coverage](https://vitest.dev/guide/coverage.html)
- [Actions checkout](https://github.com/actions/checkout)
- [Actions setup-node](https://github.com/actions/setup-node)

Essas referências não substituem a instalação, resolução de peers e auditoria
de transitivas. Não houve declaração de compatibilidade executável sem os pacotes.

## Conferência final desta execução

- npm run test:all terminou com quatro arquivos de unidade bloqueados na coleta,
  três arquivos executados, sete testes aprovados e um skip. Isso não é aprovação
  da suíte completa. Integração e E2E separados também falharam na coleta.
- Depois do build final com noEmitOnError, não existia dist/main.js: um artefato
  parcial não foi aceito nem usado como validação da aplicação.
- O wrapper nativo de migrations passou por node --check e recusou uma ação
  inexistente com saída não zero, sem abrir conexão ou gerar arquivos.
- A sintaxe YAML foi verificada pelo parser da formatação. Não houve execução de
  actionlint nem do runner GitHub; a aprovação real da pipeline segue pendente.
- O script Bash/SQL de inicialização não foi executado. Sua sintaxe e o plano de
  privilégios ainda precisam ser exercitados em cluster novo descartável. Ele usa
  NOINHERIT e suprime o registro de statements sensíveis na sessão administrativa.
- O uso da API pública DataSourceOptions evita depender de subpaths internos de
  tipos do TypeORM. Sem os pacotes, isso não substitui uma compilação real.

### Seleção explícita da configuração de testes

O executor nativo scripts/database-tests.mjs corrige a precedência da configuração:
--env-file-if-exists não substituiria as variáveis development exportadas pelo
Compose. Agora parseEnv seleciona somente os campos permitidos de .env.test para
o processo filho, sem mutar o pai ou permitir NODE_OPTIONS vindo do arquivo. A
tripla NODE_ENV=test/banco takamiya_test/role takamiya_app_test é exigida antes de
iniciar Vitest; depois as suítes repetem Zod e a identidade real do servidor.

Dois testes independentes desse executor passaram com projetos temporários e
runner artificial sem conexão PostgreSQL. Eles não são evidência de autenticação
ou execução das suítes reais de banco. Na tentativa local sem .env.test, integração
E2E devem recusar o ambiente antes de conectar, sem skip silencioso.
