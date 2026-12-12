# Documentação do Takamiya

A documentação é escrita em português brasileiro. Código novo e nomes técnicos
utilizam inglês. Os registros anteriores em FOUNDATION e FOUNDATION_REVIEW foram
preservados como histórico; o estado atual é o relatório do marco de pausa.

| Área | Documento inicial |
| --- | --- |
| Fundação | [FOUNDATION.md](FOUNDATION.md) e [auditoria](FOUNDATION_REVIEW.md) |
| Requisitos | [Estado e pendências](requirements/status.md) |
| Arquitetura | [Estrutura](architecture/project-structure.md) |
| ADR | [Configuração e persistência](adr/0001-environment-and-persistence.md) |
| Banco | [Ambientes e privilégios](database/environments.md) |
| Testes | [Estratégia e comandos](testing/strategy.md) |
| Infraestrutura | [Operação do ambiente](infrastructure/environment.md) |
| Roadmap | [Progresso](roadmap/progress.md) e [PAUSE: Environment Ready](roadmap/environment-ready.md) |

docs/diagrams permanece reservado, sem inventar diagramas de negócio ou relações
da modelagem ausentes no repositório.

## Validação operacional atual

Consulte o [roteiro PostgreSQL/TypeORM](database/operational-validation.md) e a
[evidência mais recente](roadmap/report-typeorm-validation.md). As autorizações
para SQL e inicialização de cluster estão explicitamente separadas.

## Consolidação final

O [relatório final e histórico de pré-commit](roadmap/foundation-final-consolidation.md)
consolida as evidências confirmadas de 32 testes, banco e build Docker. A
configuração técnica está concluída e o CI foi aprovado. A confirmação do backup externo protegido é pendência administrativa; procedimentos anteriores
permanecem como histórico e não devem ser repetidos sem necessidade.

## Encerramento formal

**READY — configuração técnica concluída.** Consulte o
[marco 01.12.2 — PAUSE: Environment Ready](roadmap/environment-ready.md) e o
[progresso](roadmap/progress.md). O commit 88ed036d9128bfcfa84bd2f6b26f5db763224754
e o Foundation CI #1 aprovado encerram as pendências técnicas anteriores.
Backup externo protegido: confirmação administrativa pendente. A05: primeira
release. A etapa 01.13 não está autorizada. Histórico preservado nos relatórios.
