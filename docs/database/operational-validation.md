# Validação operacional do PostgreSQL e TypeORM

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

## Execução autorizada — bloqueio efetivamente encontrado

Nesta tentativa, `docker context show` retornou **desktop-linux**. Tanto
`docker compose -f compose.yaml ps -a` quanto `docker ps -a` falharam com:

```text
permission denied while trying to connect to the docker API at npipe:////./pipe/dockerDesktopLinuxEngine
```

Não foi possível confirmar projeto, identidade, mounts ou isolamento dos containers
reais. Consequentemente, não houve SQL, geração de credenciais, inicialização de
cluster ou execução de integração/E2E. Não houve tentativa de elevar privilégios
ou contornar o bloqueio. A configuração declarada foi relida, mas não substitui
inspeção do Engine. Este registro sucede a revisão estática abaixo.

A autorização atual cobre inventário, SQL de leitura em desenvolvimento,
bootstrap do db-test após confirmar seu isolamento, autenticação runtime/migrator
de testes, integração/E2E e verificação do encerramento. **Não é necessário pedir
novamente essas autorizações.** Os pontos de autorização descritos nas seções
históricas abaixo já estão atendidos nesse escopo. DDL e mudanças administrativas
no desenvolvimento continuam proibidos sem um plano específico e novo aceite.

### Ordem manual 1 — Windows: confirmar identidade antes de operar

Executar no PowerShell com acesso ao Docker Desktop:

```powershell
Set-Location -LiteralPath 'C:\Users\LUISFERNANDOALMEIDAD\Documents\Takamiya'
docker context show
docker ps -a --format 'table {{.ID}}\t{{.Names}}\t{{.Label "com.docker.compose.project"}}\t{{.Label "com.docker.compose.service"}}'
$appId = Read-Host 'ID do container app do DevContainer Takamiya identificado na lista'
docker inspect --format '{{index .Config.Labels "com.docker.compose.project.config_files"}}' $appId
docker inspect --format '{{range .Mounts}}{{println .Type .Name .Source .Destination}}{{end}}' $appId
$project = docker inspect --format '{{index .Config.Labels "com.docker.compose.project"}}' $appId
```

Confirmar que o bind de /app aponta para este repositório e que os arquivos
Compose são os esperados. Se não corresponderem, **parar**, sem iniciar serviço.
A variável $project deve conter o projeto real, não um nome adivinhado. Então:

```powershell
docker compose -p $project -f compose.yaml ps -a
$devDbId = docker compose -p $project -f compose.yaml ps -q db
if ([string]::IsNullOrWhiteSpace($devDbId)) { throw 'Banco ativo não localizado; interrompa.' }
docker inspect --format '{{index .Config.Labels "com.docker.compose.project"}} {{index .Config.Labels "com.docker.compose.service"}} {{.Config.Image}}' $devDbId
docker inspect --format '{{range .Mounts}}{{println .Type .Name .Destination}}{{end}}' $devDbId
docker inspect --format '{{json .HostConfig.PortBindings}}' $devDbId
docker volume ls --filter "label=com.docker.compose.project=$project"
docker compose -p $project -f compose.yaml exec -T db postgres --version
docker compose -p $project -f compose.yaml exec -T db sh -c 'pg_isready -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Esperado: serviço db do mesmo projeto, imagem PostgreSQL 18, volume persistente
em /var/lib/postgresql e nenhuma porta publicada. Se houver divergência, parar.
Não executar os comandos de produção do roteiro histórico: produção está fora
da autorização desta execução.

### Ordem manual 2 — Windows/psql: inventário de desenvolvimento

Com a identidade confirmada, executar **a seção 3 deste documento**, acrescentando
`-p $project` a cada chamada Compose. As consultas estão autorizadas e permanecem
em transações READ ONLY. Se takamiya_dev não existir, não executar o connect para
esse banco e não criar banco/roles. Registrar a divergência.

Se as duas roles existirem, complementar a inspeção dentro de takamiya_dev:

```sql
BEGIN READ ONLY;
SELECT role.rolname,
       has_database_privilege(role.oid, current_database(), 'CONNECT') AS can_connect,
       has_database_privilege(role.oid, current_database(), 'CREATE') AS can_create_schema,
       has_database_privilege(role.oid, current_database(), 'TEMP') AS can_temp,
       role.rolconfig
FROM pg_roles AS role
WHERE role.rolname IN ('takamiya_app_dev', 'takamiya_migrator_dev');
SELECT role.rolname, namespace.nspname,
       has_schema_privilege(role.oid, namespace.oid, 'USAGE') AS can_use,
       has_schema_privilege(role.oid, namespace.oid, 'CREATE') AS can_create
FROM pg_roles AS role CROSS JOIN pg_namespace AS namespace
WHERE role.rolname IN ('takamiya_app_dev', 'takamiya_migrator_dev')
  AND namespace.nspname IN ('app', 'public');
SELECT grantee, table_schema, table_name, privilege_type
FROM information_schema.table_privileges
WHERE grantee IN ('takamiya_app_dev', 'takamiya_migrator_dev', 'PUBLIC')
  AND table_schema IN ('app', 'public');
ROLLBACK;
```

Esperado: CONNECT para ambas; runtime somente USAGE em app; migrator proprietário
com CREATE em app; nenhum privilégio administrativo. Ausência de tabelas é
compatível com esta fase. A listagem de grants de tabelas complementa a inspeção,
mas não substitui analisar ownership, associações e privilégios herdados.
Qualquer ajuste exige plano com SQL específico, impactos, backup verificável e
recuperação, seguido de autorização separada. Não foi possível preparar DDL
específico sem conhecer o inventário real; não aplicar script genérico.

### Ordem manual 3 — DevContainer: segredos locais somente se necessários

Executar somente após confirmar o projeto e antes de iniciar db-test. O trecho
abaixo não conecta a nenhum banco. Preserva segredos existentes, rejeita senhas
incompatíveis entre arquivos e gera apenas os valores de teste ausentes. Não
imprime valores. Não executar se db-test já estiver inicializado e suas senhas
forem desconhecidas: confirmar primeiro o estado, sem tentar rotacioná-las.

```bash
cd /app
node --input-type=module <<'NODE'
import { readFileSync, existsSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { parseEnv } from 'node:util';
import { spawnSync } from 'node:child_process';
for (const file of ['.env', '.env.test']) {
  if (spawnSync('git', ['check-ignore', '--quiet', '--', file]).status !== 0)
    throw new Error('Local secret files must be ignored by Git.');
}
let main = readFileSync('.env', 'utf8');
let test = existsSync('.env.test') ? readFileSync('.env.test', 'utf8')
  : readFileSync('.env.test.example', 'utf8');
const a = parseEnv(main), b = parseEnv(test);
if (a.TEST_DB_PASSWORD && b.DB_PASSWORD && a.TEST_DB_PASSWORD !== b.DB_PASSWORD)
  throw new Error('Existing test credentials differ; no files changed.');
const expected = { NODE_ENV: 'test', DB_HOST: 'db-test', DB_PORT: '5432',
  DB_NAME: 'takamiya_test', DB_USER: 'takamiya_app_test', DB_SSL: 'false' };
for (const [key, value] of Object.entries(expected))
  if (b[key] && b[key] !== value)
    throw new Error('Existing test target differs; no files changed.');
const runtime = a.TEST_DB_PASSWORD || b.DB_PASSWORD || randomBytes(32).toString('hex');
const admin = a.TEST_POSTGRES_PASSWORD || randomBytes(32).toString('hex');
const migrator = a.TEST_MIGRATION_DB_PASSWORD || randomBytes(32).toString('hex');
const devSecrets = [a.DB_PASSWORD, a.MIGRATION_DB_PASSWORD, a.POSTGRES_PASSWORD].filter(Boolean);
if (new Set([runtime, admin, migrator]).size !== 3 ||
    [runtime, admin, migrator].some(value => devSecrets.includes(value)))
  throw new Error('Test credentials must be exclusive; no files changed.');
function fill(text, key, value) {
  if (parseEnv(text)[key]) return text;
  const pattern = new RegExp('^' + key + '=.*$', 'm');
  return pattern.test(text) ? text.replace(pattern, () => key + '=' + value)
    : text + '\n' + key + '=' + value + '\n';
}
main = fill(main, 'TEST_DB_PASSWORD', runtime);
main = fill(main, 'TEST_POSTGRES_PASSWORD', admin);
main = fill(main, 'TEST_MIGRATION_DB_PASSWORD', migrator);
for (const [key, value] of Object.entries(expected)) test = fill(test, key, value);
test = fill(test, 'DB_PASSWORD', runtime);
test = fill(test, 'DB_POOL_MAX', '1');
writeFileSync('.env', main, { mode: 0o600 });
writeFileSync('.env.test', test, { mode: 0o600 });
console.log('Local test configuration prepared; no credentials printed.');
NODE
```

As permissões efetivas do bind Windows dependem das ACLs do host; mode 0600 não
as substitui. Não compartilhar esses arquivos. A operação mantém credenciais
existentes e não deve ser usada para recuperar senha de cluster já inicializado.

### Ordem manual 4 — Windows: provar isolamento e iniciar somente db-test

Usar a mesma janela PowerShell para preservar $project. Inspecionar a configuração
sem exibir seu ambiente (o objeto em memória contém segredos):

```powershell
$cfg = docker compose -p $project -f compose.yaml --profile test config --format json | ConvertFrom-Json
if ($LASTEXITCODE -ne 0) { throw 'Compose inválido.' }
$testService = $cfg.services.'db-test'
$testService | Select-Object image, tmpfs, volumes, ports
if ($testService.image -ne 'postgres:18-bookworm') { throw 'Imagem inesperada.' }
if ($testService.ports.Count -gt 0) { throw 'Porta publicada inesperadamente.' }
if (@($testService.volumes | Where-Object { $_.type -eq 'volume' }).Count -gt 0) { throw 'Volume persistente inesperado.' }
if (-not ($testService.tmpfs | Where-Object { $_ -like '/var/lib/postgresql*' })) { throw 'tmpfs de dados ausente.' }
docker compose -p $project -f compose.yaml --profile test ps -a db-test
```

Confirmar visualmente que volumes contém apenas o script de init read-only,
que não há bind para dados persistentes nem dados de db, e que tmpfs cobre
/var/lib/postgresql. Se db-test já existir, inspecionar seus mounts/labels como
feito com db; parar se o estado ou propriedade forem desconhecidos. Não recriar
um serviço desconhecido. Após essas confirmações, a inicialização está autorizada:

```powershell
docker compose -p $project -f compose.yaml --profile test up -d --no-deps db-test
$testId = docker compose -p $project -f compose.yaml --profile test ps -q db-test
docker inspect --format '{{index .Config.Labels "com.docker.compose.project"}} {{index .Config.Labels "com.docker.compose.service"}}' $testId
docker inspect --format '{{range .Mounts}}{{println .Type .Name .Source .Destination .RW}}{{end}}' $testId
docker inspect --format '{{json .HostConfig.PortBindings}}' $testId
docker compose -p $project -f compose.yaml --profile test ps db-test
docker compose -p $project -f compose.yaml --profile test exec -T db-test sh -c 'pg_isready -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Esperado: somente db-test iniciado, tmpfs para dados, mesmo projeto, sem portas,
healthy e accepting connections. Se ainda estiver inicializando, repetir somente
o último comando. Não usar down, remoção de volumes, restart de db ou scripts
administrativos no desenvolvimento.

### Ordem manual 5 — DevContainer: autenticação, integração e E2E

Executar **a seção 5 abaixo**, que contém os comandos psql com senha solicitada
no prompt e os SELECTs de identidade de runtime/migrator de testes. Não imprimir
senhas para obtê-las; consultar os arquivos locais no editor. Executar então:

```bash
cd /app
npm run test:integration
npm run test:e2e
```

Esperado: 2 testes de integração e 1 E2E aprovados; E2E deve comprovar
isInitialized false após app.close. Não executar a validação opcional de
autenticação do desenvolvimento da seção histórica nesta rodada: limitar-se
ao inventário de leitura autorizado. Não executar migration:show.

### Ordem manual 6 — Windows/psql: confirmar liberação das conexões

Executar **a seção 6 abaixo**, acrescentando `-p $project` ao comando Compose.
A consulta de pg_stat_activity no cluster de testes está incluída na validação
autorizada de encerramento. Esperado: zero conexões takamiya-test após as suítes,
sem execução concorrente. Não terminar sessões à força. Não parar serviços para
mascarar vazamentos. Registrar resultados resumidos e códigos de saída, sem
arquivos .env, senhas, inspect completo ou dumps da configuração.

**Estado real nesta sessão: bloqueado pelo acesso ao Docker Engine.** Autorização
recebida não equivale a validação executada. Permanecem pendentes inventário,
autenticação, 2 testes de integração, 1 E2E e comprovação do encerramento.

Revisão: 12/12/2026. Marco: **01.12.2 — PAUSE: Environment Ready**.

## Escopo e evidências

Base: [relatório mais recente](../roadmap/report-typeorm-validation.md).
TypeORM 1.1.4 instalado, 29 testes unitários aprovados, cobertura gerada,
check aprovado e ambas as auditorias sem vulnerabilidades foram confirmados
pelo responsável no DevContainer. Não repetir instalação ou check para resolver
os antigos bloqueios de DNS do terminal Windows.

Esta revisão foi estática: nenhum SQL, migration, teste com banco, inicialização
de cluster ou alteração de credencial foi executado. Os resultados abaixo são
**esperados**, ainda não evidências de execução. Somente documentação foi alterada.

## Configuração revisada

| Ambiente    | Host interno                       | Banco         | Runtime           | Migrations             |
| ----------- | ---------------------------------- | ------------- | ----------------- | ---------------------- |
| development | db                                 | takamiya_dev  | takamiya_app_dev  | takamiya_migrator_dev  |
| test        | db-test                            | takamiya_test | takamiya_app_test | takamiya_migrator_test |
| production  | db, no projeto Compose de produção | takamiya      | takamiya_app      | takamiya_migrator      |

Todos usam porta interna 5432, sem publicação no host. Desenvolvimento e produção
possuem volumes nomeados em projetos Compose distintos; testes usam tmpfs em
serviço separado. O banco de testes perde os dados ao parar o container. Não
parar o DevContainer durante as validações: shutdownAction pode parar o Compose.
Essa separação de serviços não equivale a isolamento de rede absoluto: app,
db e db-test compartilham a rede de desenvolvimento. A proteção inclui bancos,
roles e senhas distintos, além das verificações nos testes.

O bootstrap para clusters novos concede CONNECT ao runtime e ao migrator, USAGE
no schema app ao runtime e propriedade desse schema ao migrator. Ambos possuem
NOSUPERUSER, NOCREATEDB, NOCREATEROLE, NOINHERIT, NOREPLICATION e NOBYPASSRLS.
PUBLIC perde os privilégios do banco e do schema public. Runtime não recebe
CREATE, privilégios de tabelas ou associação ao migrator. Não são necessários
privilégios de tabelas nesta fundação sem entidades; futuras migrations deverão
conceder somente os privilégios necessários, sem acesso de escrita indiscriminado
à tabela de controle das migrations. NOINHERIT sozinho não substitui a revisão
das associações de roles em um cluster existente.

As opções do TypeORM mantêm synchronize, dropSchema, migrationsRun e
installExtensions em false; entities vazio; schema app; migrations JavaScript
compiladas; logging false. O pool padrão é 2, limitado pela validação a 5; nos
testes será 1. Timeout padrão: 5 segundos. TLS desativado refere-se à rede Docker
local; uma implantação externa exige revisão de transporte e certificados.
Não houve validação de um servidor de produção nem autorização de deploy.

DataSource usa configurações Zod e ESM; o wrapper de migrations usa credenciais
próprias e build compilado. **Não executar nem migration:show nesta tarefa**:
a CLI inicializa uma conexão e pode preparar a tabela de controle. Não é uma
verificação puramente estática. Não executar run, revert ou generate.

## 1. Windows — inventário sem SQL

No PowerShell, com Docker Desktop disponível:

```powershell
Set-Location -LiteralPath 'C:\Users\LUISFERNANDOALMEIDAD\Documents\Takamiya'
docker compose -f compose.yaml config --quiet
docker compose -f compose.production.yaml config --quiet
docker compose -f compose.yaml ps -a
docker ps -a --format 'table {{.Names}}\t{{.Label "com.docker.compose.project"}}\t{{.Label "com.docker.compose.service"}}'
```

Esperado: configurações aceitas sem imprimir valores do ambiente; localizar app
e db pertencentes ao DevContainer atual. Se o projeto não for takamiya-dev,
**pare e confirme o nome/arquivos usados pelo DevContainer**. Nos comandos
seguintes será necessário acrescentar `-p NOME_CONFIRMADO` a cada chamada Compose.
Não executar up para tentar encontrar o volume: isso pode criar outro cluster.
Se a validação de produção reclamar de variável obrigatória ausente, registre a
pendência; não preencha nem divulgue credenciais reais de produção nesta revisão.

Depois de confirmar o projeto correto:

```powershell
$devDbId = docker compose -f compose.yaml ps -q db
if ([string]::IsNullOrWhiteSpace($devDbId)) { throw 'Banco ativo não localizado. Pare e confira o projeto do DevContainer.' }
docker inspect --format '{{range .Mounts}}{{println .Type .Name .Destination}}{{end}}' $devDbId
docker inspect --format '{{json .HostConfig.PortBindings}}' $devDbId
docker compose -f compose.yaml exec -T db postgres --version
docker compose -f compose.yaml exec -T db sh -c 'pg_isready -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Esperado: volume nomeado de desenvolvimento em /var/lib/postgresql, ausência
de publicação de portas, PostgreSQL 18.x e accepting connections. Não usar inspect
completo ou compose config sem --quiet: podem imprimir senhas. pg_isready verifica
disponibilidade, **não comprova senha, existência do banco ou privilégios**.
O uso de TCP evita confundir a disponibilidade do servidor temporário de
inicialização via socket com a disponibilidade final. Falha de acesso ao Engine
é bloqueio do terminal; não contornar com mudança de permissões ou remoção de volumes.

## 2. Arquivos locais — preparar sem trocar credenciais existentes

No Windows, criar apenas o arquivo de teste que ainda não existir:

```powershell
if (-not (Test-Path -LiteralPath '.env.test')) { Copy-Item -LiteralPath '.env.test.example' -Destination '.env.test' }
code .env
code .env.test
```

Não copiar exemplos por cima do .env existente. Os arquivos reais são ignorados
pelo Git. Não colar seus conteúdos em relatórios ou no chat. Para senhas com
caracteres especiais, respeitar a sintaxe dos arquivos de ambiente e evitar
interpolação acidental pelo Compose; preferir valores aleatórios sem `$`, `#`,
aspas ou espaços para os **novos segredos de teste**, sem trocar os existentes.

### .env — desenvolvimento e interpolação do Compose

```dotenv
NODE_ENV=development
DB_HOST=db
DB_PORT=5432
DB_NAME=takamiya_dev
DB_USER=takamiya_app_dev
DB_POOL_MAX=2
DB_CONNECT_TIMEOUT_MS=5000
DB_SSL=false
MIGRATION_DB_USER=takamiya_migrator_dev
```

Preservar POSTGRES_USER e POSTGRES_PASSWORD administrativos existentes. DB_PASSWORD
deve corresponder à senha real de takamiya_app_dev; MIGRATION_DB_PASSWORD, à de
takamiya_migrator_dev. Não assumir que essas roles já existem. Preencher valores
não cria roles e não atualiza as senhas armazenadas no volume.

Definir também TEST_POSTGRES_PASSWORD, TEST_DB_PASSWORD e
TEST_MIGRATION_DB_PASSWORD com três segredos exclusivos do cluster descartável,
distintos dos de desenvolvimento. São consumidos pelo serviço db-test. Não
utilizar POSTGRES_PASSWORD como senha regular da aplicação.

### .env.test — somente runtime dos testes

```dotenv
NODE_ENV=test
DB_HOST=db-test
DB_PORT=5432
DB_NAME=takamiya_test
DB_USER=takamiya_app_test
DB_POOL_MAX=1
DB_CONNECT_TIMEOUT_MS=5000
DB_SSL=false
```

Acrescentar DB_PASSWORD com **o mesmo valor de TEST_DB_PASSWORD do .env**. Não
incluir segredos administrativos ou do migrator em .env.test. Os wrappers dos
testes carregam explicitamente esse arquivo e substituem as variáveis de conexão
herdadas do app, preservando o ambiente do processo pai. O carregamento nativo
de .env no start, por sua vez, não sobrescreve variáveis já exportadas.

Se credenciais de desenvolvimento forem corrigidas posteriormente com autorização,
o app já criado pelo Compose continuará com o ambiente antigo. A atualização
apenas do app poderá ser feita no Windows com o comando abaixo, **após conferir
o projeto e preservar o trabalho no editor**; ele desconecta a sessão remota,
mas não remove volumes nem reinicia db. Não é necessária para os wrappers de testes.

```powershell
docker compose -f compose.yaml up -d --no-deps --no-build app
```

## 3. Volume existente — parada para autorização de consultas

**Requer autorização específica para executar SQL somente de leitura.** Não
executado nesta revisão. O acesso administrativo aqui serve exclusivamente ao
inventário; nenhuma mudança de role, senha, banco ou schema está autorizada.

Após essa autorização, abrir no Windows uma sessão administrativa local:

```powershell
docker compose -f compose.yaml exec db sh -c 'exec psql --no-psqlrc --username "$POSTGRES_USER" --dbname postgres'
```

Se o POSTGRES_USER do container não corresponder ao administrador real do volume,
pare e confirme a identidade administrativa; não tente criar outro administrador.
Dentro do psql, executar somente:

```sql
BEGIN READ ONLY;
SELECT datname, pg_get_userbyid(datdba) AS owner
FROM pg_database
WHERE datname IN ('takamiya_dev', 'takamiya_test', 'takamiya');
SELECT rolname, rolsuper, rolcreatedb, rolcreaterole, rolinherit,
       rolreplication, rolbypassrls, rolcanlogin
FROM pg_roles
WHERE rolname IN ('takamiya_app_dev', 'takamiya_migrator_dev');
SELECT parent.rolname AS granted_role, member.rolname AS member_role
FROM pg_auth_members AS membership
JOIN pg_roles AS parent ON parent.oid = membership.roleid
JOIN pg_roles AS member ON member.oid = membership.member
WHERE member.rolname IN ('takamiya_app_dev', 'takamiya_migrator_dev');
ROLLBACK;
```

Se takamiya_dev existir, continuar no mesmo psql:

```text
\connect takamiya_dev
```

```sql
BEGIN READ ONLY;
SELECT nspname, pg_get_userbyid(nspowner) AS owner, nspacl
FROM pg_namespace WHERE nspname IN ('app', 'public');
SELECT datname, datacl FROM pg_database WHERE datname = current_database();
ROLLBACK;
```

Sair com `\quit`. ACL nula significa privilégios padrão, não ausência de acesso.
Os resultados devem ser interpretados antes de qualquer concessão/revogação.

| Diferença encontrada no volume                             | Ajuste que precisará de autorização administrativa separada                               |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| takamiya_dev ausente                                       | Criar banco separado; não renomear, apagar ou reutilizar outro banco automaticamente      |
| Runtime/migrator ausentes                                  | Criar as duas roles com flags restritas e senhas independentes                            |
| Roles existentes com privilégios ou associações adicionais | Revisar consumidores e remover somente os acessos aprovados                               |
| app ausente ou com proprietário diferente                  | Criar/ajustar schema para o migrator, com análise dos objetos existentes                  |
| PUBLIC com acessos indesejados                             | Avaliar impacto e revogar conforme plano aprovado                                         |
| Senha de runtime/migrator incompatível                     | Ajuste controlado e sincronização dos arquivos locais, sem alterar a conta administrativa |

Sem esse inventário não é possível afirmar quais ajustes são necessários no
volume real. Preparar um plano específico e backup verificado antes de mudanças;
o SQL administrativo de aplicação fica pendente, não será um script genérico
executado cegamente. Nenhuma configuração de produção será aplicada aqui.

## 4. Cluster novo de testes — autorização administrativa própria

**Requer autorização para inicializar somente o cluster descartável db-test.**
O comando up executa SQL administrativo automaticamente pelo entrypoint: criação
de roles/schema e concessões/revogações. Não é uma simples verificação de saúde.
Essa autorização não inclui alterações no volume de desenvolvimento.

No Windows, depois da autorização e do preenchimento dos segredos de teste:

```powershell
docker compose -f compose.yaml --profile test config --quiet
docker compose -f compose.yaml --profile test ps -a db-test
docker compose -f compose.yaml --profile test up -d --no-deps db-test
docker compose -f compose.yaml --profile test ps db-test
docker compose -f compose.yaml --profile test exec -T db-test sh -c 'pg_isready -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

Se já houver db-test com estado desconhecido, parar antes de up e confirmar que
é descartável. Esperado: serviço healthy e TCP accepting connections. Repetir
somente pg_isready caso a inicialização ainda esteja terminando. Não iniciar ou
recriar db, não utilizar down, down -v ou limpeza de volumes. O comando --no-deps
restringe a inicialização ao serviço escolhido.

O script initialize-new-cluster.sh foi revisado: valida ambiente/banco/admin,
exige os dois segredos, usa identificadores e literais escapados pelo psql,
suprime a saída SQL e aplica roles/schema em transação. É compatível com psql 18.
Não é idempotente e **nunca deve ser chamado manualmente contra o volume existente**.
O entrypoint oficial só o executa em diretório de dados vazio. O mount
/var/lib/postgresql corresponde ao layout da imagem PostgreSQL 18.

## 5. DevContainer — autenticação e suítes com banco

**Requer autorização específica para conexões e SQL de leitura dos testes.**
Não executar as suítes antes da preparação do cluster de testes. No Bash do
DevContainer, sem exportar senhas para o histórico:

```bash
cd /app
psql --no-psqlrc -h db-test -p 5432 -U takamiya_app_test -d takamiya_test -W
```

Digitar a senha de runtime de testes no prompt. No psql:

```sql
BEGIN READ ONLY;
SELECT current_database(), current_user;
ROLLBACK;
```

Sair com `\quit`. Esperado: takamiya_test / takamiya_app_test. Repetir o comando
abaixo para validar a autenticação **do migrator de testes**, usando sua senha
própria, sem executar migrations:

```bash
psql --no-psqlrc -h db-test -p 5432 -U takamiya_migrator_test -d takamiya_test -W
```

Executar a mesma consulta somente de leitura, esperar
takamiya_test / takamiya_migrator_test e sair com `\quit`. Então:

```bash
npm run test:integration
npm run test:e2e
```

Esperado: **2 testes de integração e 1 E2E aprovados**, não suítes vazias. Os
testes validam ambiente/banco/role antes de conectar, conferem a identidade real
depois da conexão e usam SELECT. Integração verifica ausência de superuser,
CREATEDB, CREATEROLE e CREATE no schema. Essa suíte não cobre sozinha todas as
associações e privilégios possíveis; o inventário permanece necessário.

A integração chama destroy no afterAll; o E2E inicializa o contexto Nest sem
HTTP, chama app.close em finally e exige isInitialized false depois do fechamento.
enableShutdownHooks está habilitado no bootstrap. A comprovação real desse
encerramento depende da execução acima, não dos 29 testes unitários.

Para confirmar desenvolvimento após inventário e eventuais ajustes autorizados,
usar no DevContainer `psql --no-psqlrc -h db -p 5432 -U takamiya_app_dev -d takamiya_dev -W`
e a mesma consulta de identidade. Repetir com `-U takamiya_migrator_dev` para a
role de migrations. Resultado esperado: takamiya_dev e a respectiva role.
Não usar o administrador nesses testes de autenticação. Não conectar produção.

Não é necessário repetir npm run check, cobertura ou auditorias aprovados nesta
etapa. Registrar a saída resumida das suítes, sem valores de ambiente ou senhas.

## 6. Confirmação adicional de encerramento

Após as suítes terminarem, se a autorização de leitura incluir o catálogo de
atividade do cluster de testes, abrir no Windows:

```powershell
docker compose -f compose.yaml --profile test exec db-test psql --no-psqlrc -U takamiya_test_admin -d takamiya_test
```

```sql
BEGIN READ ONLY;
SELECT count(*) AS remaining_test_connections
FROM pg_stat_activity
WHERE datname = 'takamiya_test'
  AND usename = 'takamiya_app_test'
  AND application_name = 'takamiya-test';
ROLLBACK;
```

Esperado: zero, sem outra execução simultânea dos testes. Sair com `\quit`.
Se houver conexões, aguardar brevemente e investigar clientes ativos; não usar
pg_terminate_backend. Nenhuma consulta acima imprime senhas ou textos de outras
sessões. O encerramento por sinal do processo de produção continua distinto
deste teste de app.close e não foi certificado nesta revisão.

## Riscos, recuperação e critérios de conclusão

- Falha de inicialização pode deixar PG_VERSION presente, fazendo o entrypoint
  ignorar o bootstrap em nova partida. Não repetir o script, apagar diretórios
  ou remover volumes. No desenvolvimento, preservar o estado, revisar logs
  localmente sem divulgar segredos e preparar recuperação com backup e autorização.
- No db-test, a perda de dados ao parar é intencional. Uma reinicialização desse
  serviço exige confirmar que não há teste em execução e autorizar novamente a
  inicialização; jamais aplicar essa recuperação ao db persistente.
- Em caso de falha de autenticação, conferir arquivo/role/host e ambiente herdado;
  não conceder superuser, não desativar autenticação e não alterar senhas por tentativa.
- Backup e restauração do volume existente exigem planejamento com os nomes reais
  encontrados no inventário; comandos de restore, alterações de ownership e
  operações administrativas não estão autorizados por este roteiro.
- Runtime e migrator de ambientes diferentes devem usar segredos diferentes.
  O Zod rejeita nomes/roles trocados, mas não autentica um servidor antes da conexão;
  os SELECTs de identidade completam essa verificação no banco de testes.
- A execução das suítes comprovará somente os casos existentes. Não comprova
  isolamento absoluto de rede, negação de todos os acessos cruzados, restauração
  de backup, migrations futuras ou segurança de uma implantação externa.

Registrar os resultados reais de inventário, autenticação, 2 testes de integração,
1 E2E e fechamento antes de concluir esta validação operacional. Build de imagem
de produção e execução remota do CI continuam pendências separadas, fora deste
escopo. **NOT READY** até obter as evidências restantes e aceite explícito.
Permanecer em PAUSE; não iniciar 01.13. A05 segue adiado até a primeira release.

## Referências oficiais consultadas

- [PostgreSQL 18: pg_isready](https://www.postgresql.org/docs/18/app-pg-isready.html).
- [PostgreSQL 18: GRANT](https://www.postgresql.org/docs/18/sql-grant.html).
- [Imagem oficial PostgreSQL: inicialização e layout de dados](https://hub.docker.com/_/postgres).
