# Takamiya — Requisitos não funcionais (RNF)

**Consolidação:** 13/12/2026 — PD01–PD07 resolvidas e aprovadas · **Estado:** especificação de planejamento; implementação e aceitação por requisito ainda pendentes.

## Objetivo

Definir atributos de qualidade, restrições técnicas e metas operacionais do Takamiya.

## 1. Categorias dos requisitos

| ID     | Categoria           | Objetivo                                |
| ------ | ------------------- | --------------------------------------- |
| CAT-01 | Segurança           | Proteger o sistema e suas credenciais   |
| CAT-02 | Privacidade         | Proteger os dados dos usuários          |
| CAT-03 | Desempenho          | Garantir respostas eficientes           |
| CAT-04 | Disponibilidade     | Manter o bot operacional                |
| CAT-05 | Confiabilidade      | Garantir a consistência das operações   |
| CAT-06 | Escalabilidade      | Permitir o crescimento do sistema       |
| CAT-07 | Manutenibilidade    | Facilitar a evolução do código          |
| CAT-08 | Interoperabilidade  | Facilitar integrações externas          |
| CAT-09 | Usabilidade         | Facilitar a utilização do bot           |
| CAT-10 | Testabilidade       | Garantir a qualidade das implementações |
| CAT-11 | Observabilidade     | Facilitar a identificação de problemas  |
| CAT-12 | Portabilidade       | Evitar dependência da hospedagem        |
| CAT-13 | Eficiência e custos | Manter a operação gratuita              |

## 2. Levantamento dos requisitos não funcionais

### CAT-01 — Segurança

| ID     | Requisito                                                                         | Prioridade |
| ------ | --------------------------------------------------------------------------------- | ---------- |
| RNF001 | Tokens, senhas e chaves de API deverão ser armazenados de maneira segura.         | Must       |
| RNF002 | Informações sensíveis não deverão ser versionadas no Git.                         | Must       |
| RNF003 | Todas as entradas externas deverão ser validadas.                                 | Must       |
| RNF004 | Comandos administrativos deverão possuir controle de autorização.                 | Must       |
| RNF005 | Consultas ao banco deverão utilizar parâmetros seguros contra SQL Injection.      | Must       |
| RNF006 | O bot deverá solicitar somente as permissões necessárias no Discord.              | Must       |
| RNF007 | As dependências deverão ser verificadas periodicamente quanto a vulnerabilidades. | Should     |
| RNF008 | As comunicações HTTP externas deverão utilizar HTTPS.                             | Must       |

Critérios de aceitação:

- Nenhum token deverá estar presente no código-fonte público.
- O bot não deverá exigir permissão de administrador para funcionar.
- Usuários comuns não poderão executar operações administrativas.

### CAT-02 — Privacidade

| ID     | Requisito                                                                             | Prioridade |
| ------ | ------------------------------------------------------------------------------------- | ---------- |
| RNF009 | O sistema deverá armazenar somente os dados necessários ao funcionamento.             | Must       |
| RNF010 | O tratamento de dados pessoais deverá respeitar a LGPD.                               | Must       |
| RNF011 | Dados privados não deverão ser exibidos publicamente sem autorização.                 | Must       |
| RNF012 | O sistema não deverá armazenar senhas de contas externas.                             | Must       |
| RNF013 | O sistema deverá possuir uma política de privacidade documentada.                     | Must       |
| RNF014 | Os dados pessoais deverão ser excluídos conforme a política de retenção estabelecida. | Must       |

Não precisamos armazenar e-mail, telefone, nome completo ou outras informações pessoais desnecessárias. Inicialmente, o identificador do Discord será suficiente para identificar o usuário.

### CAT-03 — Desempenho

| ID     | Requisito                                                                                           | Prioridade |
| ------ | --------------------------------------------------------------------------------------------------- | ---------- |
| RNF015 | O bot deverá responder ou confirmar o recebimento de uma interação em até 3 segundos.               | Must       |
| RNF016 | Operações internas simples deverão possuir tempo de resposta de até 1 segundo em condições normais. | Should     |
| RNF017 | Consultas externas deverão possuir tempo limite de execução configurável.                           | Must       |
| RNF018 | Operações de monitoramento não deverão bloquear os comandos dos usuários.                           | Must       |
| RNF019 | Consultas repetidas deverão ser evitadas sempre que possível.                                       | Must       |
| RNF020 | Listagens extensas deverão utilizar paginação.                                                      | Should     |

Um detalhe importante será a utilização de respostas adiadas do Discord (`deferReply`) para operações que dependam de APIs externas. Dessa maneira, o usuário saberá que sua solicitação está sendo processada.

### CAT-04 — Disponibilidade

| ID     | Requisito                                                                                               | Prioridade |
| ------ | ------------------------------------------------------------------------------------------------------- | ---------- |
| RNF021 | O sistema deverá ser projetado para operar continuamente, 24 horas por dia.                             | Must       |
| RNF022 | A aplicação deverá reiniciar automaticamente após falhas inesperadas, quando suportado pela hospedagem. | Must       |
| RNF023 | O monitoramento deverá ser retomado após reinicializações.                                              | Must       |
| RNF024 | A indisponibilidade de uma loja não deverá interromper as demais funcionalidades.                       | Must       |
| RNF025 | O sistema deverá buscar disponibilidade mensal mínima de 99%.                                           | Should     |

A disponibilidade de 99% será uma meta operacional, e não uma garantia contratual, considerando que utilizaremos hospedagem gratuita.

### CAT-05 — Confiabilidade

| ID     | Requisito                                                                    | Prioridade |
| ------ | ---------------------------------------------------------------------------- | ---------- |
| RNF026 | Operações críticas deverão preservar a integridade dos dados.                | Must       |
| RNF027 | Operações repetidas não deverão gerar registros indevidamente duplicados.    | Must       |
| RNF028 | Falhas temporárias em integrações deverão possuir mecanismos de recuperação. | Must       |
| RNF029 | O sistema deverá utilizar transações quando necessário.                      | Must       |
| RNF030 | O banco de dados deverá possuir uma estratégia de backup.                    | Must       |
| RNF031 | O processo de restauração dos backups deverá ser documentado e testado.      | Should     |

Aqui trabalharemos bastante com o conceito de idempotência, principalmente no envio de notificações e na sincronização de bibliotecas.

Se uma operação for executada novamente devido a uma falha, ela não deverá produzir efeitos duplicados indevidamente.

### CAT-06 — Escalabilidade

| ID     | Requisito                                                                                                                                                            | Prioridade |
| ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RNF032 | O sistema deverá atender inicialmente um servidor com até 50 membros.                                                                                                | Must       |
| RNF033 | O sistema deverá suportar pelo menos cinco usuários utilizando comandos simultaneamente.                                                                             | Must       |
| RNF034 | O sistema deverá suportar inicialmente até 500 produtos comerciais distintos monitorados ativamente, incluindo DLCs, sem multiplicar a contagem por região ou moeda. | Should     |
| RNF035 | A arquitetura deverá permitir atender múltiplos servidores futuramente.                                                                                              | Should     |
| RNF036 | Novas integrações deverão poder ser adicionadas sem reconstruir as regras centrais do sistema.                                                                       | Must       |

Não desenvolveremos uma infraestrutura distribuída para atender cinco pessoas, mas evitaremos decisões que impossibilitem o crescimento futuro.

### CAT-07 — Manutenibilidade

| ID     | Requisito                                                                  | Prioridade |
| ------ | -------------------------------------------------------------------------- | ---------- |
| RNF037 | O sistema deverá adotar uma arquitetura monolítica modular.                | Must       |
| RNF038 | O código deverá respeitar os princípios da Clean Architecture.             | Must       |
| RNF039 | Os princípios SOLID deverão ser aplicados quando pertinentes.              | Must       |
| RNF040 | O projeto deverá utilizar TypeScript com modo estrito habilitado.          | Must       |
| RNF041 | O código-fonte deverá utilizar nomenclaturas em inglês.                    | Must       |
| RNF042 | Decisões arquiteturais relevantes deverão ser documentadas em ADRs.        | Must       |
| RNF043 | O projeto deverá possuir análise estática automatizada.                    | Must       |
| RNF044 | Alterações no banco de dados deverão ser versionadas por migrations.       | Must       |
| RNF045 | Trechos de código complexos deverão possuir documentação técnica adequada. | Should     |

Assim como no Aurora, utilizaremos comentários para explicar decisões e implementações complexas, evitando comentários desnecessários em operações triviais.

### CAT-08 — Interoperabilidade

| ID     | Requisito                                                                                                     | Prioridade |
| ------ | ------------------------------------------------------------------------------------------------------------- | ---------- |
| RNF046 | Integrações externas deverão ser isoladas por interfaces e adaptadores.                                       | Must       |
| RNF047 | Dados provenientes de diferentes lojas deverão ser normalizados internamente.                                 | Must       |
| RNF048 | O sistema deverá respeitar os limites de requisições das APIs externas.                                       | Must       |
| RNF049 | As integrações deverão respeitar os termos de utilização das plataformas.                                     | Must       |
| RNF050 | Cada plataforma deverá implementar somente as capacidades que disponibiliza.                                  | Must       |
| RNF051 | Alterações em APIs externas deverão exigir preferencialmente modificações apenas nos respectivos adaptadores. | Should     |

Esse será um dos grupos de requisitos mais importantes para a futura integração com Epic Games, PlayStation Store e Xbox.

Fluxo conceitual de normalização dos dados externos. As regras de negócio não precisam conhecer os formatos específicos de cada loja.

### CAT-09 — Usabilidade

| ID     | Requisito                                                                               | Prioridade |
| ------ | --------------------------------------------------------------------------------------- | ---------- |
| RNF052 | A interface deverá utilizar português brasileiro.                                       | Must       |
| RNF053 | Os comandos deverão utilizar Slash Commands do Discord.                                 | Must       |
| RNF054 | Mensagens de erro deverão ser compreensíveis para usuários não técnicos.                | Must       |
| RNF055 | Notificações deverão possuir formatação visual padronizada.                             | Must       |
| RNF056 | O sistema deverá utilizar botões e menus quando facilitarem a interação.                | Should     |
| RNF057 | Informações relevantes deverão ser compreensíveis sem depender exclusivamente de cores. | Must       |

### CAT-10 — Testabilidade

| ID     | Requisito                                                                               | Prioridade |
| ------ | --------------------------------------------------------------------------------------- | ---------- |
| RNF058 | As regras de negócio deverão permitir testes isolados.                                  | Must       |
| RNF059 | O sistema deverá possuir testes unitários.                                              | Must       |
| RNF060 | O sistema deverá possuir testes de integração.                                          | Must       |
| RNF061 | Integrações externas deverão permitir a utilização de mocks e fakes.                    | Must       |
| RNF062 | Os testes deverão ser executados automaticamente pelo CI.                               | Must       |
| RNF063 | O domínio e os casos de uso deverão buscar cobertura de código mínima de 80% em linhas. | Should     |
| RNF064 | Testes automatizados não deverão modificar dados de produção.                           | Must       |

A cobertura de 80% será uma meta inicial. Mais importante que atingir uma porcentagem será garantir que as principais regras de negócio estejam realmente sendo testadas.

### CAT-11 — Observabilidade

| ID     | Requisito                                                                                                                                                                          | Prioridade |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RNF065 | O sistema deverá produzir logs estruturados.                                                                                                                                       | Must       |
| RNF066 | Erros deverão possuir informações suficientes para investigação.                                                                                                                   | Must       |
| RNF067 | Logs não deverão expor informações sensíveis.                                                                                                                                      | Must       |
| RNF068 | O sistema deverá registrar a duração e o resultado dos ciclos de monitoramento.                                                                                                    | Must       |
| RNF069 | O sistema deverá permitir verificar seu estado operacional.                                                                                                                        | Should     |
| RNF070 | Logs operacionais deverão ter rotação e retenção de 30 dias; histórico de notificações terá retenção de 90 dias, respeitando exclusão de dados pessoais e deduplicação necessária. | Must       |

Não precisamos contratar serviços externos de observabilidade. Inicialmente, podemos utilizar o logger do NestJS e os mecanismos de gerenciamento de logs do Docker.

### CAT-12 — Portabilidade

| ID     | Requisito                                                                                      | Prioridade |
| ------ | ---------------------------------------------------------------------------------------------- | ---------- |
| RNF071 | A aplicação deverá ser executável em containers Docker.                                        | Must       |
| RNF072 | As configurações de ambiente deverão ser externalizadas.                                       | Must       |
| RNF073 | O sistema não deverá depender diretamente de serviços exclusivos de um provedor de hospedagem. | Must       |
| RNF074 | A aplicação deverá ser compatível com ambientes Linux ARM64 e AMD64, após validação.           | Should     |
| RNF075 | O ambiente de desenvolvimento deverá ser reproduzível por DevContainer.                        | Must       |

Esse grupo será especialmente importante caso precisemos abandonar a Oracle Cloud e migrar para outra hospedagem.

### CAT-13 — Eficiência e custos

| ID     | Requisito                                                                                                          | Prioridade |
| ------ | ------------------------------------------------------------------------------------------------------------------ | ---------- |
| RNF076 | O sistema deverá operar com orçamento mensal de R$ 0,00.                                                           | Must       |
| RNF077 | O sistema não deverá depender de APIs obrigatoriamente pagas.                                                      | Must       |
| RNF078 | Consultas externas deverão ser centralizadas para evitar desperdício de recursos.                                  | Must       |
| RNF079 | O sistema deverá limitar a quantidade de requisições externas simultâneas.                                         | Must       |
| RNF080 | O armazenamento de históricos deverá evitar registros redundantes.                                                 | Must       |
| RNF081 | O sistema deverá possuir limites configuráveis de consumo de recursos.                                             | Should     |
| RNF082 | A aplicação deverá buscar consumo de memória inferior a 256 MB em condições normais, desconsiderando o PostgreSQL. | Should     |
| RNF083 | O sistema não deverá contratar ou ativar automaticamente recursos pagos.                                           | Must       |

## 3. Metas técnicas

| Indicador                      | Meta ou restrição                                 |
| ------------------------------ | ------------------------------------------------- |
| Custo mensal                   | R$ 0,00 (obrigatório)                             |
| Interações Discord             | Resposta ou confirmação em até 3 s                |
| Operações internas simples     | Até 1 s em condições normais                      |
| Disponibilidade mensal         | 99% (meta, não garantia)                          |
| Memória do bot                 | Inferior a 256 MB, excluindo PostgreSQL           |
| Monitoramento de preços        | Intervalo inicial de 60 minutos                   |
| Cobertura                      | 80% em linhas para domínio e casos de uso         |
| Produtos distintos monitorados | 500 inicialmente, incluindo DLCs                  |
| Comunidade inicial             | Até 50 membros; pelo menos 5 usuários simultâneos |

As metas de capacidade, desempenho, disponibilidade e memória exigem validação operacional.

## 4. Distribuição

84 requisitos: 83 distribuídos nas 13 categorias originais e RNF084 como complemento de eficiência e custos aprovado por PD02.

## 5. Restrições arquiteturais

Com base nos requisitos não funcionais, estabelecemos as seguintes restrições para o desenvolvimento:

| Restrição                                | Justificativa                    |
| ---------------------------------------- | -------------------------------- |
| Não utilizar microsserviços inicialmente | Evitar complexidade operacional  |
| Não depender de Redis                    | Reduzir consumo e infraestrutura |
| Não depender de RabbitMQ                 | Evitar serviços adicionais       |
| Não depender de APIs pagas               | Garantir custo zero              |
| Não manter segredos no GitHub            | Segurança                        |
| Não acoplar o domínio ao Discord.js      | Manutenibilidade                 |
| Não acoplar o domínio ao TypeORM         | Independência da persistência    |
| Não acoplar o domínio às APIs das lojas  | Extensibilidade                  |
| Não acoplar o sistema à Oracle Cloud     | Portabilidade                    |

Observe que o NestJS será nosso framework principal, mas as regras centrais de negócio não deverão depender diretamente dele.

Essa independência nos permitirá alterar bibliotecas, integrações ou até mesmo frameworks futuramente com menor impacto no sistema.

## Origem e aplicação

Levantamento original 00.5. Os 83 identificadores originais foram preservados, com os refinamentos aprovados de PD01–PD07; RNF084 foi acrescentado sequencialmente. Consulte [requisitos funcionais](functional-requirements.md) e [regras de negócio](business-rules.md).

## Complemento aprovado — PD02

| ID     | Requisito                                                                                                                                                                         | Prioridade |
| ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RNF084 | Controlar separadamente o orçamento de requisições por produto comercial, região e moeda, independentemente da cota global de produtos ativos; Brasil/BRL será o mercado inicial. | Must       |

Reserva transacional de notificações, tentativas controladas e reconciliação serão implementadas sobre PostgreSQL/TypeORM, sem Redis/RabbitMQ, conforme RN136–RN140 e ADR-007. A retenção operacional nunca impedirá a exclusão pessoal; cópias de deduplicação devem respeitar a política de privacidade. Valores técnicos de tentativas/backoff e orçamento de requisições ainda precisarão de configuração e testes; não são novas decisões de negócio pendentes. Total atual: **84 RNF**.
