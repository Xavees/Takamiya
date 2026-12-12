# Testes da fundação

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

| Script           | Responsabilidade                                                                 |
| ---------------- | -------------------------------------------------------------------------------- |
| test             | Testes unitários/da fundação, sem banco real                                     |
| test:watch       | Mesma suíte em observação                                                        |
| test:cov         | Unidade com provider V8 compatível e relatórios text, lcov e json-summary        |
| test:integration | Testes PostgreSQL reais de conexão, identidade e privilégios                     |
| test:e2e         | Ciclo completo do contexto Nest com conexão real e fechamento do pool            |
| test:all         | Unidade, integração e E2E, em sequência, sem apresentar suíte vazia como sucesso |
| typecheck        | Tipagem de src, testes e configurações Vitest                                    |
| check            | Lint, typecheck, unidade, build e formatação; não exige banco                    |

Os testes originais de DI, metadados, hooks, logs e limpeza foram preservados.
A suíte bootstrap de unidade troca somente a composição raiz por módulo exclusivo
de testes; o bootstrap continua validando configuração e criando contexto Nest.
Novas suítes cobrem configurações válidas/inválidas e opções seguras do TypeORM.

Integração/E2E só aceitam NODE_ENV=test, DB_NAME=takamiya_test e DB_USER=
takamiya_app_test. Antes de qualquer verificação funcional, conferem a identidade
retornada pelo servidor. Não fazem DELETE, DROP, TRUNCATE, synchronize, migration,
reset ou criação de tabelas. Nenhum teste depende de credencial Discord.

Copie .env.test.example para .env.test manualmente, preenchendo a senha do runtime
de testes correspondente a TEST_DB_PASSWORD. Não copie .env de desenvolvimento.
O executor usa parseEnv nativo do Node para ler apenas .env.test. Os campos explícitos de teste desse arquivo substituem os valores de desenvolvimento herdados do Compose somente no processo filho. Sem arquivo, o ambiente exportado precisa ser explicitamente de testes, como no CI. O processo pai não é alterado. Configuração ausente,
ambiente incorreto ou banco inacessível causam falha; não há skip silencioso.

Dentro do DevContainer, depois de iniciar db-test no host:

```sh
npm run test:all
npm run test:cov
```

O teste antigo de junction pode ser ignorado por EPERM no sandbox Windows. Deve
rodar normalmente no Linux. Esse skip não é um teste aprovado. Nenhuma porcentagem
de cobertura é afirmada sem relatório gerado pelo provider instalado.

Na execução atual, as novas suítes não puderam ser validadas: o registry está
inacessível, os novos pacotes estão ausentes e o lockfile ainda precisa ser
resolvido. Consulte os resultados reais no relatório Environment Ready.

O executor nativo scripts/database-tests.mjs recusa antecipadamente a combinação errada de NODE_ENV/banco/role. Ele não aceita NODE_OPTIONS nem variáveis arbitrárias do arquivo de teste. Dois testes independentes exercitam a seleção explícita do arquivo e a recusa de produção sem iniciar o processo de testes.

Quando .env.test existe, o executor remove os campos DB/NODE_ENV herdados antes de carregar os campos desse arquivo: não mistura senhas ou hosts de desenvolvimento com a configuração de testes. Defaults e obrigatoriedade continuam sendo verificados centralmente pelo Zod no processo de testes.
