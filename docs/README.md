# Documentação do Takamiya

Documentação em português brasileiro; código-fonte e nomes técnicos em inglês.
Configuração técnica concluída e validada. **Foundation CI #5 aprovado**, conforme confirmação do responsável. O planejamento está documentado; isso não representa implementação ou aceitação automatizada das funcionalidades.

**01.12.2 — PAUSE: Environment Ready.** A próxima etapa é **01.13 — Discord Developer Portal**, mediante autorização explícita. Entidades TypeORM e migrations de negócio não foram implementadas; as tabelas serão implementadas progressivamente nos respectivos módulos.

## Índice

| Área                      | Documentos                                                                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Visão do produto          | [Visão geral](requirements/project-overview.md)                                                                                      |
| Requisitos funcionais     | [92 RF](requirements/functional-requirements.md)                                                                                     |
| Requisitos não funcionais | [84 RNF](requirements/non-functional-requirements.md)                                                                                |
| Regras de negócio         | [150 RN e limites oficiais](requirements/business-rules.md)                                                                          |
| Rastreabilidade           | [Matriz de RF, RNF e RN](requirements/traceability-matrix.md)                                                                        |
| Arquitetura               | [Estrutura do projeto](architecture/project-structure.md)                                                                            |
| Decisões                  | [18 ADRs de planejamento](adr/architecture-decisions.md) e [ADR operacional 0001](adr/0001-environment-and-persistence.md)           |
| Modelagem                 | [Conceitual, lógica e física](database/database-model.md) e [SQL de referência](database/takamiya-schema-mvp.sql)                    |
| Diagramas                 | [12 diagramas do sistema](diagrams/system-diagrams.md)                                                                               |
| Banco                     | [Ambientes e privilégios](database/environments.md) e [validação operacional](database/operational-validation.md)                    |
| Testes                    | [Estratégia](testing/strategy.md)                                                                                                    |
| Infraestrutura            | [Ambiente](infrastructure/environment.md) e [atualização do TypeORM](infrastructure/typeorm-1-upgrade.md)                            |
| Roadmap                   | [Progresso](roadmap/progress.md) e [PAUSE: Environment Ready](roadmap/environment-ready.md)                                          |
| Auditoria atual           | [Revisão documental final e pendências](roadmap/documentation-review.md)                                                             |
| Histórico                 | [Consolidação da fundação](roadmap/foundation-final-consolidation.md) e [validação do TypeORM](roadmap/report-typeorm-validation.md) |

## Referências e estado

O arquivo citado anteriormente como takamiya-scheme.sql está versionado como [takamiya-schema-mvp.sql](database/takamiya-schema-mvp.sql). É uma referência de modelagem, não uma migration nem evidência de tabelas implantadas. Não executar como etapa de setup. A ADR operacional 0001 tem numeração própria e não duplica os IDs ADR-001–ADR-018 do planejamento.

RN121–RN132 estão consolidadas, com os refinamentos posteriores aprovados; PD01–PD07 estão resolvidas e aprovadas. RF091–RF092, RNF084 e RN133–RN150 foram acrescentados sequencialmente. Vínculos candidatos da matriz permanecem planejamento; não comprovam implementação por requisito. O encerramento das decisões e as pendências técnicas estão centralizados na [auditoria](roadmap/documentation-review.md#pendências-para-aprovação).

Os antigos links a FOUNDATION.md, FOUNDATION_REVIEW.md e requirements/status.md foram substituídos pelos documentos existentes; nenhum histórico ausente foi recriado artificialmente. Histórico disponível permanece nos relatórios da fundação. Backup externo protegido: confirmação administrativa pendente. A05: primeira release.
