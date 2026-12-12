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

O [relatório final e checklist pré-commit](roadmap/foundation-final-consolidation.md)
consolida as evidências confirmadas de 32 testes, banco e build Docker. As
pendências atuais são segurança, CI remoto e aceite; procedimentos anteriores
permanecem como histórico e não devem ser repetidos sem necessidade.
