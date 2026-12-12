# Testes da fundação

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
