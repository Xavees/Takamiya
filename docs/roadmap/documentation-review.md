# Encerramento da revisão documental — Takamiya

Data: 13/12/2026. **PD01–PD07 resolvidas e aprovadas pelo responsável.**
Configuração técnica concluída e validada; Foundation CI #5 aprovado conforme evidência anterior do responsável. **PAUSE — Environment Ready** preservada. A próxima etapa continua **01.13 — Discord Developer Portal**, somente mediante autorização explícita.

## Decisões complementares aprovadas

| ID   | Decisão incorporada                                                                                                                                                                                                                                | Estado               |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| PD01 | 40 produtos comerciais de jogos por usuário; mesmo jogo em duas lojas ocupa duas posições. DLCs em cota independente de 80 produtos. Não multiplicar cotas por servidor.                                                                           | Resolvida e aprovada |
| PD02 | 500 produtos comerciais distintos ativos, incluindo jogos/DLCs. Um produto entre regiões/moedas ocupa uma posição; orçamento de requisições por mercado separado. Brasil/BRL inicialmente.                                                         | Resolvida e aprovada |
| PD03 | Pausados mantêm cotas individuais; sem interessados ativos libera capacidade global e preserva histórico. Reativação valida capacidade disponível sob proteção concorrente.                                                                        | Resolvida e aprovada |
| PD04 | Menções exigem consentimento explícito revogável e independente das notificações gerais. Wishlist, biblioteca e preços-alvo privados. Representação física futura necessária.                                                                      | Resolvida e aprovada |
| PD05 | Reserva transacional PostgreSQL/TypeORM, tentativas controladas, reconciliação quando possível, registro de falhas/inconclusivos; sem reenvio indiscriminado, garantia absoluta exactly-once ou Redis/RabbitMQ.                                    | Resolvida e aprovada |
| PD06 | Logs 30 dias; notificações 90 dias; deduplicação enquanto necessária com privacidade; preços indefinidamente; dados pessoais sete dias após saída de todos os servidores ou exclusão solicitada. Retenção operacional não impede exclusão pessoal. | Resolvida e aprovada |
| PD07 | Incluir produto de identidade confirmada mesmo com preço ausente; informar temporariedade e consultar nos ciclos posteriores. Identidade não confirmada bloqueia inclusão; ausência nunca vale zero.                                               | Resolvida e aprovada |

## Quantitativos e identificadores

| Artefato                  | Antes              | Atual                         | Alteração                                                                                          |
| ------------------------- | ------------------ | ----------------------------- | -------------------------------------------------------------------------------------------------- |
| Requisitos funcionais     | 90                 | **92**                        | RF091: controle independente do consentimento; RF092: reconciliação e resultados de envio          |
| Requisitos não funcionais | 83                 | **84**                        | RNF084: orçamento de requisições por produto/região/moeda separado da capacidade global            |
| Regras de negócio         | 132                | **150**                       | RN133–RN150: consentimento, reserva/recuperação, retenção, cotas e inclusão com preço indisponível |
| ADRs de planejamento      | 18                 | **18**                        | Refinadas decisões existentes, sem renumerar ou criar arquitetura                                  |
| Diagramas identificados   | 12                 | **12**                        | Fluxos DIA007–DIA009 e notas DIA011 atualizados; nenhum novo ID                                    |
| Decisões complementares   | 7 questões abertas | **7 aprovadas, zero abertas** | PD01–PD07 resolvidas                                                                               |

Todos os IDs anteriores foram preservados; os acréscimos são sequenciais. A ADR operacional 0001 permanece separada dos 18 IDs de planejamento. Os novos requisitos tornam rastreáveis a autorização de menções, a reconciliação de envios e o orçamento por mercado, sem duplicar a mera habilitação geral de notificações ou a capacidade de produtos. Refinamentos dos textos existentes foram propagados à matriz.

A [matriz](../requirements/traceability-matrix.md) possui os 326 requisitos/regras individuais (92 + 84 + 150), além da tabela de vínculo de PD01–PD07 a RF/RNF/RN/ADR/diagramas. Estado P significa implementação/verificação planejada; decisões aprovadas não são funcionalidades aprovadas em testes. Os 32 testes de fundação e CI #5 são evidências anteriores, não certificação das novas regras.

## Documentos atualizados

- RF: RF025 refinado para identidade/preço; RF091–RF092 acrescentados e critérios de aceitação documentados.
- RNF: RNF034 e RNF070 refinados; RNF084 acrescentado. Retenção não é mais proposta.
- RN: cotas, contagem global, concorrência, menções e limites de ALL_DLCS refinados; RN133–RN150 acrescentados e todas as PD marcadas aprovadas.
- ADR: refinados ADR-007, ADR-008, ADR-012, ADR-014 e ADR-018; monólito modular com comunicação direta preservado.
- Modelagem: políticas planejadas atualizadas; trabalhos físicos futuros separados do modelo atual e sem editar o SQL.
- Diagramas: identidade comercial como condição da inclusão, preço indisponível sem zero, orçamento por mercado, consentimento e reserva/recuperação aprovados nos fluxos. Classes/DER não receberam campos ou estados que não existem no DDL de referência.
- Índice, README, visão geral, progresso e prontidão atualizados com decisões aprovadas e quantitativos. Relatórios anteriores permanecem históricos.

## Adequações técnicas futuras — não implementadas

As decisões de negócio estão encerradas. Permanecem trabalhos técnicos para implementação progressiva, detalhados na [modelagem](../database/database-model.md#adequações-físicas-futuras--não-implementadas):

1. Representar consentimento revogável para menções em separado de users.notifications_enabled, e revalidá-lo antes de enviar.
2. Projetar reserva persistente, recuperação após falha/expiração e representação de resultado inconclusivo. O DDL atual não possui lease/PROCESSING ou estado de reconciliação; nenhuma coluna/enum foi adicionada ou escolhida definitivamente.
3. Definir parâmetros finitos de tentativas, backoff, prazo de reserva e orçamento por mercado, com testes de concorrência e falhas; não inventar valores nesta revisão.
4. Implementar expurgo de logs/notificações e remoção pessoal, preservando deduplicação necessária sem manter dados pessoais contra a política. Os CHECKs e CASCADE atuais não comprovam sozinhos a política completa.
5. Implementar cotas/reativações e identidade confirmada com transações/testes; capacidade técnica de 500 produtos requer medição, não só aprovação documental.

Os comentários legados do SQL que chamam retenção de 30/90 dias de proposta são históricos e foram superados por PD06. O arquivo SQL foi preservado integralmente nesta tarefa, inclusive esses comentários, conforme a restrição de não alterar DDL/referência existente. A futura implementação deverá seguir as decisões aprovadas.

## Pendências para aprovação

**Nenhuma de PD01–PD07 permanece pendente de aprovação.** O título é mantido para preservar links de relatórios anteriores. Os trabalhos técnicos acima são execução futura, não reabertura das sete decisões.

Confirmação do backup externo protegido permanece pendência administrativa. A05 continua adiada até a primeira release. Não há autorização para criar entidades, migrations ou iniciar 01.13 nesta tarefa.

## Validações deste encerramento

Prettier nos Markdown alterados e verificação de formatação. Conferência estática dos IDs únicos/sequenciais, textos da matriz, vínculos diretos e links locais; comparação do SHA-256 do SQL antes/depois para certificar preservação nesta tarefa. Resultados finais: Prettier aprovado; 92 RF, 84 RNF e 150 RN únicos/sequenciais e presentes uma vez na matriz, com zero diferenças de texto; 18 ADRs e 12 diagramas únicos; zero referências diretas a IDs inexistentes e zero links/âncoras locais quebrados. SHA-256 do SQL antes/depois idêntico: 543E28A95CA555D18A765276CE539E776850EE1141BA2523BBCC6A90D1A3B789. git diff --check aprovado. Nenhuma execução de SQL, teste com banco ou migration.

Não foi repetido npm run check nesta atualização exclusivamente documental: a tentativa anterior no Windows já ficou registrada como bloqueada por pacotes ausentes no node_modules local. Isso não altera as evidências anteriores do DevContainer/CI. Não foi instalado pacote nem alterada infraestrutura para contornar a limitação.

## Encerramento

Revisão documental encerrada no escopo aprovado: decisões incorporadas e rastreáveis, implementação pendente e **PAUSE — Environment Ready preservada**. Não houve código de negócio, entidades, migrations, SQL executado, alteração de dependências/infraestrutura/volumes, commit ou push. Próxima etapa: **01.13 — Discord Developer Portal**, mediante autorização explícita futura.

## Histórico da revisão anterior — questões já resolvidas

O registro abaixo documenta a identificação original das sete questões e o resultado anterior do check Windows. Expressões como “pendente de aprovação” ou quantitativos 90/83/132 pertencem ao momento anterior; o estado atual é o encerramento acima.

<details>
<summary>Revisão documental anterior preservada integralmente</summary>

# Revisão documental final — Takamiya

Data: 13/12/2026. Escopo exclusivo: documentação, sem implementação.

## Parecer

**Configuração técnica concluída e validada; planejamento documentado.** O
responsável confirmou a aprovação do **Foundation CI #5**. Não foi fornecido um
novo URL/commit específico desse run nesta solicitação; não se reutiliza o URL do
CI #1 como se fosse do #5. Evidências anteriores de 32 testes locais, auditorias,
PostgreSQL, TypeORM, Docker e DevContainer permanecem históricas.

**PAUSE — Environment Ready preservada.** A próxima etapa de desenvolvimento será
**01.13 — Discord Developer Portal**, somente após autorização explícita.
Entidades TypeORM e migrations de negócio ainda não foram implementadas. As
12 tabelas serão implementadas progressivamente nos respectivos módulos. O SQL
existente é referência de modelagem, não um comando de setup ou migration aplicada.

A consolidação documental RN121–RN132 está confirmada pela redação fornecida pelo
responsável. A revisão não aprova autonomamente novas decisões de negócio nem
marca requisitos de produto como implementados.

## Inventário e verificações

| Artefato      | Resultado da conferência                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------------------------ |
| RF            | 90 linhas, 90 IDs únicos; sequência RF001–RF090 completa                                                           |
| RNF           | 83 linhas, 83 IDs únicos; sequência RNF001–RNF083 completa                                                         |
| RN            | 132 linhas, 132 IDs únicos; sequência RN001–RN132 completa                                                         |
| Matriz        | 90 RF + 83 RNF + 132 RN, cada ID uma vez; textos iguais aos documentos de origem após correção                     |
| ADRs          | 18 IDs únicos ADR-001–ADR-018; ADR operacional 0001 separado, sem renumerar decisões                               |
| Diagramas     | 12 IDs únicos DIA001–DIA012; DIA005 possui duas visões complementares, não um 13º diagrama identificado            |
| Modelagem     | Modelo conceitual/lógico/físico e DER referem as mesmas 12 tabelas do SQL de referência                            |
| SQL           | 12 CREATE TABLE, 13 FKs, duas PKs compostas e 10 índices adicionais, conferidos estaticamente                      |
| Implementação | Sem entidades TypeORM e sem migrations de negócio; código de infraestrutura não equivale a tabelas implementadas   |
| Links         | Caminhos Markdown/HTML locais e âncoras conferidos após correção; links externos não certificados por esta revisão |

O inventário de IDs distingue definições das referências repetidas em índices e
matriz. Referências diretas aos IDs existentes foram conferidas; intervalos e
vínculos candidatos não são provas de relação semântica de cada requisito com
todos os membros do intervalo. A matriz continua explicitamente planejada e seus
vínculos precisam ser refinados conforme casos de uso e testes forem criados.

## Correções realizadas

1. RN121–RN132 adotam a redação de referência desta solicitação, incluindo RN123
   sobre inclusão e ativação de monitoramentos em geral. Removidos os avisos de
   numeração provisória e reconstrução ainda não conferida. Não há alegação de
   transcrição literal da conversa.
2. Matriz sincronizada com os textos das RN; RN124–RN132 passaram de R (redação a
   revisar) para P (implementação/verificação planejadas), sem marcar como entregues.
3. Limites oficiais consolidados: 40 jogos desejados; 80 DLCs; 500 produtos globais
   incluindo DLCs; cinco contas por usuário/plataforma; 50 jogos por lote;
   biblioteca sem teto individual fixo; sete dias para dados pessoais após saída
   de todos os servidores autorizados; histórico geral de preços indefinido.
   Limites individuais não se multiplicam por servidor.
4. Retenção RN066 explicitada em relação à saída de todos os servidores autorizados,
   em consonância com RN065/RN068 e o prazo oficial. Não alterado o prazo de sete dias.
5. Identificado o nome real do SQL: docs/database/takamiya-schema-mvp.sql. O nome
   takamiya-scheme.sql citado no pedido e em textos antigos é tratado como referência
   anterior, sem criar duplicata ou renomear arbitrariamente o arquivo existente.
6. Diagramas/modelagem passaram a apontar para o SQL e a matriz existentes, em vez
   de indicar caminho ainda não confirmado ou diagrama/matriz ainda por produzir.
7. Atualizados somente os comentários iniciais do SQL para indicar referência e
   implementação progressiva. Nenhum DDL, constraint, índice ou seed foi modificado;
   nenhum SQL foi executado.
8. Índice corrigido: removidos links quebrados a FOUNDATION.md, FOUNDATION_REVIEW.md
   e requirements/status.md, ausentes do checkout atual. Relatórios disponíveis
   foram preservados e ligados pelo índice; documentos ausentes não foram recriados.
9. ADR operacional e estrutura de diretórios deixaram de apresentar instalação,
   lockfile ou validação operacional como bloqueios atuais. As 18 decisões
   arquiteturais aprovadas foram preservadas, sem nova arquitetura.
10. README, visão geral, progresso, prontidão e consolidação passaram a registrar
    Foundation CI #5 aprovado, planejamento documentado e próxima etapa 01.13,
    distinguindo desenvolvimento planejado de funcionalidades realmente existentes.
    Preservadas as alterações anteriores do README sobre apresentação e issues.

## Pendências para aprovação

Os valores dos limites oficiais **não** estão em discussão. Os pontos abaixo
exigem decisão sobre sua aplicação ou sobre comportamentos ainda não definidos.
Não foram resolvidos por inferência nesta revisão.

| ID   | Questão identificada                                                                                                  | Referências                                                     | Decisão necessária                                                                                                             |
| ---- | --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| PD01 | O limite é de 40 jogos, mas wishlist_items identifica produto comercial e admite o mesmo jogo em lojas diferentes     | RN034, RN081, RN087; RF024–RF033; UQ(user_id, store_product_id) | Definir quando ofertas multiloja do mesmo jogo ocupam uma ou mais posições e como desejos de DLC interagem com a cota de jogos |
| PD02 | Textos anteriores agrupam contagem global por loja/região e às vezes moeda; o limite oficial é 500 produtos distintos | RN036, RN084–RN087; ADR-008, ADR-012; current_prices            | Distinguir identidade do produto de unidade de consulta por mercado e definir a aplicação da cota sem alterar o valor 500      |
| PD03 | Itens pausados aparecem na wishlist e não devem ser confundidos com consultas ativas                                  | RF031, RN081, RN123; wishlist_items.is_paused                   | Definir efeitos de pausa/desativação e reativação nas cotas individuais e globais, preservando validação transacional          |
| PD04 | Listas privadas coexistem com menções públicas; o modelo tem notifications_enabled, mas não consentimento específico  | RN102–RN108; ADR-014; DIA009                                    | Confirmar consentimento explícito e representação do controle de menções públicas                                              |
| PD05 | Envio Discord e confirmação no banco não são atômicos; não há lease/PROCESSING no modelo atual                        | RN041–RN047; ADR-007; DIA009/DIA011                             | Aprovar política de resultados ambíguos, reserva concorrente, tentativas e reconciliação, sem promessa de exactly-once         |
| PD06 | Logs de 30 dias e notificações de 90 dias são propostas, não prazos aprovados                                         | RN126–RN129; SQL; RNF070                                        | Aprovar retenção operacional sem quebrar deduplicação e sem substituir os sete dias pessoais ou histórico comercial indefinido |
| PD07 | DIA007 permite preço indisponível, mas identidade comercial pode não estar confirmada                                 | RN001–RN005, RN048–RN056; RF025; DIA007                         | Definir tratamento de inclusão quando a fonte não confirma a identidade do produto, sem interpretar falha como preço zero      |

As cotas agregadas, expurgo após sete dias, deduplicação e histórico por alterações
não são garantidos apenas pelo DDL atual. São responsabilidades futuras da
aplicação com testes e transações; isso não autoriza adicionar entidades ou
migrations nesta tarefa. O MVP não inclui tabelas dedicadas de contas/biblioteca/
DLCs, pois esses recursos pertencem às expansões previstas. Não há obrigação de
implementar todos os RF Must simultaneamente só por sua prioridade documental.

## Validações e limitações desta sessão

- Inventários e comparação automática de IDs/textos da matriz: executados.
- Caminhos relativos, âncoras Markdown/HTML, nomes de tabelas e colunas do DER:
  conferidos estaticamente, sem executar SQL nem instalar ferramentas.
- Prettier: aplicado aos documentos Markdown modificados, incluindo README;
  comentários do SQL foram revisados sem instalar plugin de formatação SQL.
- npm run check: **executado e reprovado nesta sessão Windows**, depois do lint.
  typecheck encontrou TS2307 por ausência local de zod, typeorm e @nestjs/typeorm;
  TS7053 apareceu como erro derivado da configuração sem os tipos do Zod.
  Pelo encadeamento com &&, testes, build e format:check não foram alcançados nessa
  execução. A formatação documental foi validada separadamente.
- O node_modules Windows desta sessão não compartilha o volume de dependências
  Linux do DevContainer. Não foi feita instalação, reinstalação, stub ou mudança
  em configurações para contornar essa limitação. O resultado não substitui a
  confirmação anterior do CI #5 nem comprova aprovação de novo CI para este diff.

Após revisar o diff, executar no **DevContainer já configurado**, sem reinstalar
pacotes, e registrar o resultado desta revisão:

```bash
cd /app
npm run check
```

A renderização visual dos 12 diagramas no GitHub e a validação de URLs externos
não foram certificadas automaticamente. Metas de capacidade/desempenho, fontes
externas e uma implantação de produção não se tornam aprovadas só pela revisão
textual. Confirmação de backup externo protegido continua pendência administrativa;
A05 segue adiada até a primeira release.

## Encerramento

Histórico dos relatórios foi preservado, com cabeçalho de estado atual. Nenhuma
nova decisão de negócio foi aplicada às pendências acima. Sem alterações de
código-fonte, dependências, infraestrutura, dados ou volumes; sem entidades,
migrations, SQL executado, commit ou push. O trabalho termina na **PAUSE —
Environment Ready**, aguardando autorização específica para 01.13 — Discord
Developer Portal.

</details>
