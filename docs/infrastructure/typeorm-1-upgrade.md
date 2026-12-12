# Atualização planejada: TypeORM 0.3.31 → 1.1.4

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

Data: 12/12/2026. Estado: **preparada, não instalada nem validada nesta sessão**.
Marco mantido: **01.12.2 — PAUSE: Environment Ready**.

## Justificativa

O responsável identificou três alertas moderados na auditoria executada no
DevContainer, associados à cadeia TypeORM/glob/minimatch. Não foi recebido um
relatório JSON com IDs dos advisories, portanto não se atribuem CVEs específicos
nem se afirma que os três alertas representam vulnerabilidades independentes.

A atualização usa a major oficial, sem overrides ou correção forçada de transitivas.
As notas oficiais de TypeORM 1.0 registram a substituição de glob por tinyglobby.
Isso é motivo para atualizar a dependência proprietária da cadeia, mas **não é
prova de audit limpo**: outras dependências podem manter glob/minimatch no grafo.
A resolução real e os dois modos de npm audit precisam ser repetidos após instalar.

## Compatibilidade avaliada

| Componente                | Evidência e parecer                                                                                                                                                                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| NestJS 11                 | Mantido. A integração 11.0.3 aceita Nest common/core ^10 ou ^11 no lockfile atual.                                                                                                                                                                           |
| @nestjs/typeorm 11.0.3    | Peer registrado: typeorm ^0.3.0 ou ^1.0.0-dev, que abrange releases estáveis 1.x. O anúncio oficial informa suporte a TypeORM 1 a partir da integração 11.0.1. Sem motivo identificado para atualizar Nest ou seu adaptador.                                 |
| Node 24 / ES2023          | Atendem ao requisito documentado de TypeORM 1.x: Node 20+ e ES2023. A verificação do manifesto exato de 1.1.4 pelo registry ficou bloqueada.                                                                                                                 |
| TypeScript 5.9            | Preservado. A release 1.1.4 passou a usar TS6 em seu próprio build; isso não é prova de requisito TS6 para consumidores. A compatibilidade efetiva das declarações com TS5.9 continua pendente de typecheck com o pacote instalado.                          |
| PostgreSQL 18 / pg 8.23.1 | Mantidos. A documentação atual suporta o driver postgres via pg e as opções utilizadas. Não foi realizada autenticação, inicialização de DataSource ou verificação SQL nesta tarefa. A resolução do peer pg específico de 1.1.4 deve ser conferida pelo npm. |
| ESM / NodeNext            | Mantidos DataSource/DataSourceOptions da API pública, imports .js e configuração compilada. Não há dependência de APIs Connection ou carregamento automático TYPEORM_* removidos. CLI publicada e build ainda dependem de verificação local.                 |

Parecer: há base documental para a migração planejada, sem incompatibilidade
identificada que exija alterar a stack. Isso **não equivale a aprovação executável**
de TypeORM 1.1.4 com TypeScript 5.9 ou PostgreSQL: pacotes/tipagem/testes continuam
pendentes. O aviso ERESOLVE emitido durante a tentativa offline não foi ignorado
com flags; não é possível concluir a resolução a partir de um registry inacessível.

## Revisão dos pontos utilizados

| Área                               | Resultado                                                                                                                                                                                                                          |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DataSource                         | Já utiliza a API atual. Export default da instância, sem initialize no import. Nenhum ajuste funcional necessário identificado.                                                                                                    |
| DatabaseModule                     | forRoot, retryAttempts=1 e fechamento gerenciado pelo Nest preservados. Sem troca do adaptador.                                                                                                                                    |
| Conexão                            | Bancos e roles por ambiente, TLS, pool pequeno e validação Zod preservados. synchronize, dropSchema, migrationsRun e installExtensions continuam false.                                                                            |
| Descoberta de migrations           | Mesmo padrão restrito a .js compilados; normalização explícita para barras /, portátil no Windows/Linux.                                                                                                                           |
| CLI                                | Wrapper, ações explícitas, uso do DataSource compilado e filtragem de logs preservados. A existência do arquivo cli.js da distribuição será checada somente com --version após instalar. Nenhum comando migration:* foi executado. |
| APIs removidas                     | Não há uso de Connection, funções globais, ormconfig ou repositórios/decorators legados. O nome typeorm_migrations é apenas o nome da tabela de controle, não uma API removida.                                                    |
| Regras novas de consultas/relações | Não há entidades, relações, QueryBuilder ou CRUD de negócio para converter. Defaults mais estritos não foram enfraquecidos; nenhuma estratégia de nomes legada foi instalada.                                                      |
| Testes                             | Mantidos; acrescentada uma asserção do padrão portátil de migrations, sem conexão. Integração/E2E não executados porque fazem SQL, proibido nesta revisão.                                                                         |

## Alterações aplicadas

- package.json declara agora typeorm exatamente 1.1.4.
- database-options.ts normaliza o padrão de migrations para barras /.
- database-options.test.ts verifica a descoberta de .js e ausência de barras invertidas.
- Este registro e os resumos da fundação documentam a atualização planejada.

Nenhum outro pacote foi alterado no manifesto para forçar compatibilidade. Não
foram utilizados codemod, audit fix, --force, --legacy-peer-deps ou overrides.
Não houve SQL, criação/execução de migrations, alteração de credenciais, volumes,
arquitetura, funcionalidades, commit ou push.

## Instalação e validação: resultados reais

O lockfile atualizado pelo usuário contém TypeORM 0.3.31, @nestjs/typeorm 11.0.3,
pg 8.23.1, glob 10.5.0 e minimatch 9.0.9. O node_modules do DevContainer Linux
não é o node_modules disponível nesta sessão Windows; aqui faltam também Zod,
TypeORM e o provider de cobertura. Não se desconsidera a instalação realizada
pelo responsável dentro do container.

| Comando/verificação                                            | Resultado nesta sessão                                                                                            |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| npm view typeorm@1.1.4 version engines peerDependencies --json | ENOTFOUND registry.npmjs.org                                                                                      |
| npm install typeorm@1.1.4 --save-exact                         | Tentativa normal, sem bypass; falhou por ENOTFOUND                                                                |
| package-lock.json                                              | Preservado; continua na versão anterior. SHA-256 BAC23537686DC59968E432CC9184690FA5FF9DBDD4D0D11E90011EDB89805504 |
| npm run check                                                  | Lint aprovado; typecheck falhou pelos pacotes ausentes nesta sessão. Não aprovou a atualização.                   |
| npm run test:cov                                               | Provider @vitest/coverage-v8 ausente no host; nenhum relatório gerado                                             |
| npm audit                                                      | Falhou por DNS; sem conclusão sobre os alertas                                                                    |
| npm audit --omit=dev                                           | Falhou por DNS; sem conclusão sobre dependências de produção                                                      |

O manifesto e o lockfile estão temporariamente divergentes quanto ao TypeORM.
Não use npm ci ou publique essa revisão antes de resolver normalmente o lockfile.
Nenhum hash ou conteúdo de pacote foi fabricado para simular a atualização.

## Comandos exatos no DevContainer com rede

No diretório /app, sem executar qualquer SQL ou migration:

```sh
npm view typeorm@1.1.4 engines peerDependencies --json
npm install --save-exact typeorm@1.1.4
npm ls typeorm @nestjs/typeorm @nestjs/common @nestjs/core pg typescript
npm ci
node node_modules/typeorm/cli.js --version
npm run check
npm run test:cov
npm audit
npm audit --omit=dev
npm ls glob minimatch --all
```

Se houver conflito real de peer, erro de tipagem ou testes, interrompa e forneça
o resultado para análise; não contorne com flags. Revise package-lock.json e
confirme TypeORM 1.1.4 e a remoção da cadeia vulnerável antes de aprovar. A ausência
de glob/minimatch por essa cadeia não garante a ausência deles por outras origens.

Não execute test:all, test:integration, test:e2e, npm start ou migration:* nesta
verificação: podem acessar banco/SQL. Os testes unitários de check/cobertura usam
composição e recursos de testes sem conexão real. A validação com PostgreSQL
continua pendente para uma tarefa que autorize esse acesso explicitamente.

O estado do ambiente permanece **NOT READY** até a atualização do lockfile e as
validações necessárias. Não há avanço para 01.13.

## Referências oficiais

- [Guia de migração 0.3 → 1.0](https://typeorm.io/docs/releases/1.0/upgrading-from-0.3/)
- [Notas 1.0: runtime e substituição de glob](https://typeorm.io/docs/releases/1.0/release-notes/)
- [Release 1.1.4](https://github.com/typeorm/typeorm/releases/tag/1.1.4)
- [Anúncio e suporte da integração Nest](https://github.com/typeorm/typeorm/blob/master/docs/blog/v1-release/typeorm-v1-release.md)
- [Driver PostgreSQL e opções](https://typeorm.io/docs/drivers/postgres/)
