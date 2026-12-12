# Fundação técnica do Takamiya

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
[Consolidação final](roadmap/foundation-final-consolidation.md).

## Histórico e procedimento anterior

Os estados e pontos de parada abaixo refletem revisões anteriores. Bloqueios de
instalação, check, autenticação, testes com banco e build de produção já foram
superados pelas evidências acima; não representam pendências atuais. Comandos
operacionais anteriores ficam somente como referência: não repetir configurações
ou operações administrativas já concluídas.

## Estado consolidado — revisão operacional de 12/12/2026

Fonte mais recente: [report-typeorm-validation.md](roadmap/report-typeorm-validation.md).
TypeORM **1.1.4 instalado e registrado no lockfile**, 29 testes unitários aprovados,
cobertura gerada, npm run check aprovado e npm audit / npm audit --omit=dev com
zero vulnerabilidades, conforme evidências do responsável no DevContainer.
Os avisos de módulos do editor foram resolvidos. Instalação, resolução de pacotes,
check e auditorias **não são mais bloqueios atuais**. Resultados de tentativas
anteriores no Windows ficam somente como histórico, sem invalidar o container.

A revisão estática de Compose, bootstrap de clusters, Zod, DataSource, módulo
Nest, CLI e testes preservou PostgreSQL 18, roles separadas e as quatro flags
synchronize/dropSchema/migrationsRun/installExtensions em false. O roteiro
[Validação operacional](database/operational-validation.md) contém comandos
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
[Atualização do TypeORM](infrastructure/typeorm-1-upgrade.md). As referências a 0.3.31 e ao lockfile anterior
nas seções antigas são históricas. O hash preservado nesta revisão é
BAC23537686DC59968E432CC9184690FA5FF9DBDD4D0D11E90011EDB89805504.

Mantido **NOT READY — 01.12.2: PAUSE: Environment Ready**. Não avançar para 01.13.

## Estado atual — 12/12/2026

**NOT READY — 01.12.2: PAUSE: Environment Ready.**

A01–A04 permanecem preservados e A05 continua adiado até a primeira release.
As etapas 01.4/01.5 foram consolidadas. Os arquivos para 01.8–01.12 foram preparados,
mas a instalação e a validação completa estão bloqueadas. Não há autorização para
avançar ao roadmap de funcionalidades ou à etapa 01.13.

Zod 4.6.7, TypeORM 0.3.31, @nestjs/typeorm 11.0.3, pg 8.23.1 e
@vitest/coverage-v8 4.1.12 estão declarados no manifesto, **não instalados**.
Vitest foi fixado em 4.1.12 para acompanhar o provider. A rede retornou ENOTFOUND;
o lockfile anterior foi preservado. **npm ci não está pronto** enquanto npm install
não resolver as novas dependências e atualizar o lockfile no terminal com rede.
Não houve fabricação de resoluções, instalação alternativa ou bypass do Docker.

AppModule agora compõe somente configuração e infraestrutura PostgreSQL. Não há
módulos de negócio, entidades, tabelas do MVP, migrations de negócio, Discord.js,
integrações Steam, Event Bus ou HTTP. A validação de ambiente ocorre antes de criar
o contexto; dados inválidos produzem erro genérico. TypeORM tem synchronize,
dropSchema, migrationsRun e installExtensions desabilitados. O wrapper de
migrations executa somente ações explicitamente solicitadas, usando JS compilado.

| Documento atual                                   | Conteúdo                                              |
| ------------------------------------------------- | ----------------------------------------------------- |
| [Índice](README.md)                               | Organização consolidada da documentação               |
| [ADR](adr/0001-environment-and-persistence.md)    | Decisões técnicas preservadas e opções desta etapa    |
| [Banco](database/environments.md)                 | Bancos, roles, privilégios e volumes novos/existentes |
| [Testes](testing/strategy.md)                     | Unidade, integração, E2E, cobertura e guards          |
| [Infraestrutura](infrastructure/environment.md)   | Variáveis, comandos, pipeline e operação segura       |
| [Progresso](roadmap/progress.md)                  | Etapas concluídas/preparadas/bloqueadas               |
| [Environment Ready](roadmap/environment-ready.md) | Resultados reais, bloqueios e comandos manuais        |
| [Auditoria](FOUNDATION_REVIEW.md)                 | Revisão atual e evidências históricas preservadas     |

O namespace técnico dos bancos é development/takamiya_dev, test/takamiya_test e
production/takamiya. Há roles de runtime e migrations distintas e contas
administrativas separadas. Apenas clusters novos receberão o script de bootstrap.
**Nenhuma conta, senha, banco ou dado de volume existente foi alterado.** A mudança
dos nomes na configuração não renomeia ou reconfigura automaticamente um cluster.
O plano de adaptação de volumes existentes continua pendente de autorização.

Lint e validação Compose passaram. As novas dependências ausentes impedem
check/tipagem/build e a coleta das novas suítes. Unidade independente de main, limpeza e seleção de ambiente: sete testes aprovados e um skip por EPERM de junction no Windows.
Cobertura não foi gerada. Docker Engine/buildx e npm audit continuam bloqueados.
Não usar os resultados históricos de nove testes como validação das novas conexões.

O script verify-tools.sh continua escrevendo somente a exceção Git /app do usuário
node antes das verificações. A tabela de extensões e as opções en,pt-BR/Takamiya
permanecem no registro abaixo e na configuração do DevContainer. Nenhuma nova
extensão, ferramenta de produção ou serviço pago foi adicionado.

README e licença foram preservados. Não houve commit ou push. O único novo serviço
é um PostgreSQL de testes efêmero e isolado, habilitado explicitamente por profile;
a imagem final da aplicação continua sem ferramentas do estágio development.

## Registro histórico — fundação anterior às integrações atuais

As seções abaixo preservam as evidências e decisões das revisões anteriores.
Referências a AppModule vazio, ausência de ORM e testes aprovados descrevem aquele
momento. Para o estado atual, prevalecem os documentos e resultados listados acima.

Atualizado em 12/12/2026. Marco obrigatório: **01.12.2 — PAUSE: Environment Ready**.
A01–A04 foram autorizados para correção. A05 permanece adiado até a primeira
release. Esta preparação não autoriza o início das funcionalidades.

## Stack e limites

Node 24, npm 11, NestJS 11 Standalone sem HTTP, TypeScript strict/ES2023/NodeNext
ESM, PostgreSQL 18, Oxlint, Prettier e Vitest. Monólito modular com Clean
Architecture pragmática e comunicação direta, sem Event Bus.

AppModule permanece vazio: não existem módulos de negócio, entidades, repositories,
migrations, ORM ou integrações Discord. Zod, TypeORM e Discord.js não foram
instalados. Não houve mudança no banco, credenciais ou volumes, commit ou push.

## Inicialização e encerramento

src/bootstrap.ts usa createApplicationContext com abortOnError:false para propagar
falhas ao ponto de entrada, além de enableShutdownHooks para encerramento por
sinais. O logger interno do Nest é desabilitado nessa inicialização: erros de
providers podem conter strings de conexão, tokens ou outras configurações.

src/main.ts aguarda bootstrap. Em falha, registra apenas uma mensagem fixa e marca
process.exitCode=1; não imprime o objeto de erro, mensagem original ou stack.
Isso reduz detalhes de diagnóstico por decisão de proteção de configuração.
Os logs internos do Nest ficam desabilitados enquanto não houver outra política. Uma política estruturada de logs, se necessária, será definida em etapa própria.

O módulo vazio inicializa e termina normalmente, sem timer artificial para manter
o processo ativo. Os testes fecham os contextos explicitamente com await app.close.
Nenhum recurso do PostgreSQL ou Discord é utilizado pelos testes desta etapa.

## Scripts npm e build

- npm run check: lint, tipagem, testes, build e verificação de formatação.
- npm run build: dispara prebuild e depois tsc -p tsconfig.build.json.
- prebuild: node scripts/clean-dist.mjs, sem dependências adicionais.
- npm start: executa dist/main.js com leitura opcional do .env local.
- npm run start:dev: tsc-watch; não executa prebuild a cada recompilação.
- npm run lint: Oxlint em src, test e scripts. ESLint não é utilizado.

A limpeza resolve a raiz pela URL do próprio script, não pelo cwd. O único destino
é dist dessa raiz. Antes da remoção recursiva, valida lstat e o caminho real;
recusa symlink/junction, arquivo comum ou destino inesperado. Dist ausente é
aceito. Não recebe caminhos do usuário, de argumentos ou de variáveis de ambiente.
Usa fs/promises e path nativos, compatíveis com Windows e Linux.

O estágio build do Docker copia scripts para executar prebuild. O estágio final
copia apenas dependências de runtime, dist, package.json e LICENSE; não incorpora
os testes, documentação, scripts de limpeza ou ferramentas de desenvolvimento.

## Testes da fundação

Os módulos e providers de test/fixtures são exclusivos dos testes:

- Inicialização e encerramento do contexto standalone real, sem API HTTP.
- Injeção por construtor com identidade da instância resolvida pelo container.
- Metadados design:paramtypes e providers do decorator Module.
- Falha real de factory propagada pelo bootstrap, sem log do conteúdo do erro.
- Ponto de entrada em sucesso/falha, saída não zero e mensagem sanitizada.
- Ordem dos hooks de inicialização e fechamento, aguardando o fechamento de dois
  MessagePorts reais e verificando a liberação do recurso.
- Limpeza de build em projetos temporários: cwd diferente, preservação de irmãos,
  dist ausente, arquivo comum e recusa de symlink/junction.

O teste de junction sinaliza skip apenas se a criação do link for negada com
EPERM no Windows. Não ignora falhas da limpeza. Esse cenário deve ser confirmado
no Linux ou em terminal com permissão para criar o link. Não há novo transpiler.
A comprovação de fechamento por app.close não substitui um teste futuro de SIGTERM
na aplicação Linux com integrações reais.

## Docker e PostgreSQL

Development instala Git, OpenSSH Client, certificados CA, Curl, Bash, less, procps,
ripgrep, unzip e PostgreSQL Client 18 pelo PGDG com HTTPS e signed-by. Os índices
APT são removidos após a instalação. O cliente não instala outro servidor.

Os estágios build, production-dependencies e production partem independentemente
de node:24-bookworm-slim: ferramentas de development não entram na imagem final.
Produção usa usuário node. Seu Compose configura init, filesystem da aplicação
somente leitura, capabilities removidas e no-new-privileges. Ambos os serviços
possuem rotação de logs json-file de 10 MB por arquivo e três arquivos.

PostgreSQL 18 usa volume em /var/lib/postgresql e healthcheck pg_isready. Não há
portas publicadas. No DevContainer, o endereço de rede é db:5432. Não há conexão
automática de aplicação nem SQL de inicialização. Os projetos Compose de
desenvolvimento e produção são independentes e têm volumes distintos por padrão.

A05: digests de imagens e maior congelamento de versões do sistema operacional
ficam para a primeira release. A configuração não fixa arquitetura, usando imagens
e pacotes de plataforma compatíveis com AMD64 e ARM64; builds efetivos nas duas
arquiteturas ainda dependem do Docker Engine.

## Git, locale e efeitos de verify-tools.sh

O usuário remoto é node. O postStartCommand e verify-tools.sh executam
`git config --global --replace-all safe.directory /app '^/app$'`. Global significa
configuração do usuário node, não configuração system. A exceção é somente /app;
não é utilizado wildcard e a proteção de ownership permanece ativa.

**verify-tools.sh não é somente leitura.** Ele reaplica essa exceção Git de forma
idempotente, depois lê a configuração, verifica o repositório e imprime caminhos,
versões e locale. Verifica certificados CA e a inicialização do Perl. Não instala
pacotes, conecta ao banco, executa SQL, remove arquivos ou modifica volumes.

postCreateCommand executa npm ci e esse script. npm ci substitui as dependências
no volume node_modules conforme o lockfile; não modifica o volume do banco.
postStartCommand reaplica a exceção Git em cada início, inclusive após cópia de
configuração local pelo VS Code.

LANG, LC_ALL e LANGUAGE são C.UTF-8 apenas em development. O build exige charset
UTF-8. Não se altera o locale, collation ou os dados do PostgreSQL. Scripts .sh
usam LF pelo .gitattributes.

## VS Code: extensões e preferências

A lista consolidada de customizations.vscode.extensions contém 21 identificadores.
VS Code resolve versões compatíveis; a declaração não comprova instalação ou
ativação. Nenhuma preferência pessoal de tema, fonte ou ícones foi sobrescrita.
Dracula Theme Soft, charmed-light, autoSave e compactFolders continuam herdados.

| Extensão              | ID                                                         | Observação                                          |
| --------------------- | ---------------------------------------------------------- | --------------------------------------------------- |
| Discord Presence      | icrawl.discord-vscode                                      | Executa como UI no Windows, já instalado localmente |
| Oxc                   | oxc.oxc-vscode                                             | Workspace Linux; Oxlint, sem Oxfmt                  |
| Prettier              | esbenp.prettier-vscode                                     | Formatador das linguagens suportadas                |
| Container Tools       | ms-azuretools.vscode-containers                            | Gerenciamento pelo Docker do host                   |
| Dev Containers        | ms-vscode-remote.remote-containers                         | UI local                                            |
| GitLens               | eamodio.gitlens                                            | Ferramentas Git                                     |
| Git Graph             | mhutchie.git-graph                                         | Histórico Git                                       |
| GitHub Pull Requests  | GitHub.vscode-pull-request-github                          | PRs e issues                                        |
| Error Lens            | usernamehw.errorlens                                       | Diagnósticos no editor                              |
| Material Icon Theme   | pkief.material-icon-theme                                  | Disponível, sem substituir o tema ativo             |
| npm IntelliSense      | christian-kohler.npm-intellisense                          | Imports npm                                         |
| Path IntelliSense     | christian-kohler.path-intellisense                         | Caminhos                                            |
| SQLTools              | mtxr.sqltools                                              | Sem conexão ou senha pré-configuradas               |
| Driver PostgreSQL     | mtxr.sqltools-driver-pg                                    | Complemento do SQLTools                             |
| DotENV                | mikestead.dotenv                                           | Sintaxe de ambiente                                 |
| YAML                  | redhat.vscode-yaml                                         | Configuração YAML                                   |
| Markdown All in One   | yzhang.markdown-all-in-one                                 | Documentação                                        |
| Todo Tree             | Gruntfuggly.todo-tree                                      | TODOs                                               |
| Code Spell Checker    | streetsidesoftware.code-spell-checker                      | Inglês e pt-BR                                      |
| Dicionário brasileiro | streetsidesoftware.code-spell-checker-portuguese-brazilian | Suporte a pt-BR                                     |
| Conventional Commits  | vivaxy.vscode-conventional-commits                         | Auxílio manual, sem commit automático               |

cSpell.language permanece en,pt-BR; cSpell.words inclui Takamiya. Não foram
instalados IntelliCode, ESLint, TypeScript nightly ou integrações não utilizadas.
Copilot não foi adicionado porque não foi identificado no inventário local.

Oxc usa /app/node_modules/oxlint/bin/oxlint e /usr/local/bin/node; lint onSave e
fixes explícitos. Se persistir falha de LSP, consulte Output > Oxc (Lint) e
Oxc: Restart oxlint Server. Não se desabilita validação de assinatura de extensões.
TypeScript usa node_modules/typescript/lib. Bash é o terminal padrão; artefatos
ficam excluídos de busca/watchers quando apropriado.

Discord Presence declara extensionKind=ui, comunicando-se com o Discord no host
Windows. Não é necessário expor sockets, credenciais ou portas. Confirme pelo
comando Developer: Show Running Extensions e, se necessário, reconecte a extensão.
A presença do editor é independente da futura conexão Discord do bot.

## Validação e operação

As evidências desta correção e da auditoria original estão em
[FOUNDATION_REVIEW.md](FOUNDATION_REVIEW.md). Nenhuma dependência foi adicionada,
o lockfile foi preservado e A05 permanece adiado. Acesso ao Engine, prontidão real
do PostgreSQL, build de produção, funcionamento das extensões e execução Linux
precisam ser confirmados no terminal do responsável se esta sessão for bloqueada.

Após reconstruir com Dev Containers: Rebuild Container, mantendo os nomes dos
projetos e volumes, execute no terminal Bash:

```sh
bash .devcontainer/verify-tools.sh
npm run check
```

Não use down -v ou prune. Rebuild não exige apagar dados. Os novos testes e a
limpeza de dist usam apenas recursos de aplicação e diretórios temporários.
Alterações somente em TypeScript/docs não exigem rebuild da imagem, mas mudanças
de settings/extensões podem exigir reabertura da janela do DevContainer.

README e LICENSE permanecem preservados. O projeto continua em **01.12.2 — PAUSE:
Environment Ready**, aguardando autorização explícita antes das próximas etapas.
