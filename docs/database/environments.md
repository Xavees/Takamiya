# PostgreSQL: ambientes e privilégios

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

| Ambiente    | Banco         | Role da aplicação | Role de migrations     |
| ----------- | ------------- | ----------------- | ---------------------- |
| development | takamiya_dev  | takamiya_app_dev  | takamiya_migrator_dev  |
| test        | takamiya_test | takamiya_app_test | takamiya_migrator_test |
| production  | takamiya      | takamiya_app      | takamiya_migrator      |

Esses nomes são decisões de infraestrutura, não mudanças na modelagem do MVP.
A conta administrativa POSTGRES_USER é separada das roles acima. A validação
Zod recusa admin como DB_USER; testes também conferem current_database/current_user.

## Clusters novos

Somente em um cluster vazio, o entrypoint oficial PostgreSQL executa o script
montado em docker-entrypoint-initdb.d. Ele cria as roles limitadas, revoga acesso
PUBLIC ao banco/schema public, cria o schema app pertencente ao migrator e concede
CONNECT/USAGE ao runtime. Não cria tabelas de negócio ou metadados de migrations.

As roles não têm SUPERUSER, CREATEDB, CREATEROLE, REPLICATION ou BYPASSRLS.
Runtime não recebe CREATE no schema nem privilégios de escrita na tabela de
controle do TypeORM. Como ainda não existem tabelas do MVP, não são concedidos
privilégios genéricos em tabelas futuras: cada migration autorizada deverá conceder
ao runtime somente as operações e sequências necessárias aos objetos criados.

O script lê as senhas do ambiente no psql, sem passá-las como argumentos. Sua
saída em caso de falha é genérica. Preencha valores locais exclusivos e distintos
antes de inicializar um cluster novo. Não use senhas reais em documentação ou CI.

O serviço db preserva o volume nomeado existente. O serviço opcional db-test usa
tmpfs, isolado e efêmero, sem porta publicada ou dados persistentes do usuário.
Não confunda iniciar um novo db-test com reconfigurar o volume de desenvolvimento.

## Volumes existentes — não há aplicação automática

Mudar POSTGRES_DB, senhas no ambiente ou montar scripts de init **não renomeia
bancos nem muda usuários/senhas já armazenados**. O entrypoint ignora os scripts
em clusters previamente inicializados. Não apague o volume para contornar isso.

Procedimento pendente de autorização específica:

1. Fazer backup e inventário do cluster, bancos, roles, objetos e proprietários.
2. Confirmar se já existem takamiya_dev/takamiya_test/takamiya e os schemas.
3. Preparar, revisar e aprovar um plano de criação/grants/ownership compatível
   com os objetos existentes, sem DROP, TRUNCATE, reset ou renomeação automática.
4. Definir credenciais em canal seguro e aplicar apenas o SQL aprovado.
5. Validar login da aplicação e do migrator, isolamento e privilégios efetivos.

Não execute initialize-new-cluster.sh manualmente contra esses volumes. Mesmo
após falha parcial de inicialização de um volume novo, não use down -v: diagnostique
e aprove a recuperação apropriada. Nenhuma operação administrativa foi executada
nesta tarefa. O script só será aplicado automaticamente a clusters novos; no CI,
é chamado uma vez contra o serviço descartável recém-criado do próprio job.

## Migrations explícitas

As opções synchronize:false, dropSchema:false e migrationsRun:false são fixas.
installExtensions:false evita criação automática de extensões na conexão runtime.
MIGRATION_DB_USER/PASSWORD são exigidos apenas pela CLI, não pela aplicação.

```sh
npm run migration:show
npm run migration:create -- MigrationName
npm run migration:generate -- MigrationName
npm run migration:run
npm run migration:revert
```

Somente create não conecta ao banco. Generate inspeciona o schema e grava código;
run/revert alteram o banco e só devem ser executados após revisão e autorização
apropriadas. Nenhum desses comandos foi executado nesta tarefa. Show mostra
somente entradas de migrations filtradas; mensagens de conexão não são expostas.

Os comandos que precisam de DataSource compilam antes e usam exclusivamente
dist/infrastructure/database/data-source.js, em ESM. A pasta src/.../migrations
é o local dos futuros arquivos .ts; o build gera seus .js em dist. A imagem runtime
não é um ambiente de autoria/execução administrativa de migrations.
