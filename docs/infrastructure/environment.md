# Operação da fundação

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
[Consolidação final](../roadmap/foundation-final-consolidation.md).

## Histórico e procedimento anterior

Os estados e pontos de parada abaixo refletem revisões anteriores. Bloqueios de
instalação, check, autenticação, testes com banco e build de produção já foram
superados pelas evidências acima; não representam pendências atuais. Comandos
operacionais anteriores ficam somente como referência: não repetir configurações
ou operações administrativas já concluídas.

Estado atual: **NOT READY**, por dependências não instaladas/lockfile pendente e
validações bloqueadas. Não inicie o roadmap de funcionalidades.

## Recuperar a instalação no terminal com rede

O manifesto declara versões estáveis escolhidas para a stack existente. A instalação
nesta sessão falhou por ENOTFOUND; o lockfile antigo foi preservado, sem fabricar
resoluções ou hashes. Consequentemente npm ci e a pipeline não estão prontos até
o passo abaixo ser concluído e o lockfile revisado.

```sh
npm install
npm ls --depth=0
npm ci
npm run check
npm run test:cov
npm audit
```

npm install deverá atualizar package-lock.json com a resolução real. Não use
--force ou --legacy-peer-deps. Se houver conflito de peer, interrompa e revise as
versões; compatibilidade completa é uma validação pendente, não uma aprovação.
O provider @vitest/coverage-v8 foi declarado exatamente na versão 4.1.12, assim
como Vitest. TypeORM 1.1.4 é agora o alvo de atualização planejada, preservando Nest 11 e seu adaptador 11.0.3. A justificativa, os limites da análise e as verificações pendentes estão em [typeorm-1-upgrade.md](typeorm-1-upgrade.md).

## Variáveis e segredos

NODE_ENV aceita development, test e production. DB_HOST/NAME/USER/PASSWORD são
necessários; DB_PORT=5432, DB_POOL_MAX=2, DB_CONNECT_TIMEOUT_MS=5000 e DB_SSL=false
têm defaults limitados. Nomes de banco e usuário são verificados contra o ambiente.
Não são validadas variáveis Discord, Steam ou outras funcionalidades ainda ausentes.

DB_SSL=true usa validação de certificado (rejectUnauthorized:true). Compose usa
false exclusivamente na comunicação com o banco local da rede Docker. Para banco
remoto, configure TLS e cadeia de confiança apropriados; não desative validação
de certificado. Não imprima .env nem docker compose config completo com senhas.

Preencha .env existente manualmente conforme .env.example, preservando as senhas
administrativas já existentes. Não substitua credenciais armazenadas no cluster
apenas editando .env. O cliente de migrations usa MIGRATION_DB_USER/PASSWORD;
o runtime não recebe esses valores no Compose de produção.

## Compose e PostgreSQL

```sh
docker compose -f compose.yaml config --quiet
docker compose -f compose.production.yaml config --quiet
docker compose -f compose.production.yaml build app
```

Nenhum dos arquivos publica 5432. Não há Docker-in-Docker, broker ou serviço pago.
O volume postgres_data existente foi preservado. Antes de iniciar a aplicação,
consulte [a política de volumes existentes](../database/environments.md).

Para um serviço de testes novo, preencha TEST_POSTGRES_PASSWORD, TEST_DB_PASSWORD
e TEST_MIGRATION_DB_PASSWORD no .env local e inicie somente o serviço isolado:

```sh
docker compose -f compose.yaml --profile test up -d db-test
```

No terminal do DevContainer, com .env.test correto:

```sh
npm run test:integration
npm run test:e2e
```

Mantenha DB_HOST=db-test; não é necessário expor uma porta no host. Para verificar
somente prontidão pelo host, sem SQL ou mudança administrativa:

```sh
docker compose -f compose.yaml exec -T db sh -c 'pg_isready -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Uma conexão/autenticação runtime é comprovada pelos testes de integração, não
somente pelo healthcheck. O banco de desenvolvimento existente pode ainda não
possuir os nomes e roles novos. Não execute scripts administrativos nele sem
autorização específica. Não remova volumes nem utilize down -v ou prune.

## Aplicação e encerramento

Depois de instalar dependências e aprovar a configuração do banco:

```sh
npm run build
npm start
```

O bootstrap valida antes de abrir conexões; usa abortOnError:false e logger:false.
Falhas produzem apenas Takamiya failed to start. e código 1. TypeORM fecha o
DataSource pelo hook de encerramento do Nest. O E2E verifica app.close; SIGTERM
com recursos reais no Linux ainda precisa de confirmação. Não há servidor HTTP.

## GitHub Actions

.github/workflows/ci.yaml usa Linux, Node 24/npm 11, cache npm e npm ci. Executa
lint, tipagem, formatação, unidade com cobertura, integração, E2E e build.
O PostgreSQL 18 do job é novo e isolado, com senhas sintéticas descartáveis; a
aplicação usa role limitada. O job Node e o PostgreSQL compartilham a rede interna dos containers do GitHub; nenhuma porta é publicada. O cliente psql da distribuição é instalado somente no container descartável do job para reutilizar o bootstrap de roles.

Permissões contents:read, credenciais de checkout não persistidas e cancelamento
de execuções superadas por PR/ref. Push somente em main evita duplicar a pipeline
para branches de PR. O merge em main é validado como novo estado do repositório.
Não há deploy, serviços pagos ou secrets de Discord. O workflow não foi executado
remotamente nesta tarefa e falhará no npm ci enquanto o lockfile não for atualizado.

Software livre e Docker não garantem hospedagem gratuita. A plataforma e suas
quotas persistem como pendência, sem provisionamento ou gasto nesta fase.
