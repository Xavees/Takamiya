# Takamiya — Regras de negócio (RN)

**Consolidação:** 12/12/2026 · **Estado:** especificação de planejamento; implementação e aceitação por requisito ainda pendentes.

## Objetivo

Formalizar as decisões de comportamento do sistema. As regras orientam o domínio, os casos de uso, as migrations e os testes.

**Proveniência:** RN001–RN120 foram recuperadas dos três textos originais. RN081 foi atualizada pela decisão posterior de 40 jogos. RN121–RN123 foram recuperadas em conteúdo (redação consolidada). As decisões associadas a RN124–RN132 foram recuperadas, mas a correspondência exata entre cada identificador e sua redação original não está disponível; a tabela final é uma reconstrução proposta, explicitamente sujeita à conferência.

## Limites vigentes

| Recurso                        | Limite                     | Abrangência                                                           |
| ------------------------------ | -------------------------- | --------------------------------------------------------------------- |
| Wishlist                       | 40 jogos                   | Por usuário, não por servidor                                         |
| DLCs monitoradas               | 80                         | Por usuário, não por servidor                                         |
| Produtos distintos monitorados | 500                        | Global, contabilizando produtos por loja, região e moeda; inclui DLCs |
| Contas vinculadas              | 5                          | Por usuário e plataforma                                              |
| Cadastro manual em lote        | 50 jogos                   | Por operação                                                          |
| Biblioteca                     | Sem limite individual fixo | Por usuário                                                           |

## 1. Jogos adicionados durante uma promoção

| ID    | Regra de negócio                                                                                                             |
| ----- | ---------------------------------------------------------------------------------------------------------------------------- |
| RN001 | Ao adicionar um jogo à lista de desejos, o sistema deverá consultar seu preço atual.                                         |
| RN002 | Caso o jogo esteja em promoção, o usuário deverá ser informado imediatamente.                                                |
| RN003 | O sistema deverá apresentar o preço original, o preço atual, a porcentagem de desconto e o menor preço histórico disponível. |
| RN004 | Caso não exista histórico de preços, o sistema deverá informar sua indisponibilidade.                                        |
| RN005 | O cadastro na lista de desejos não dependerá da existência de uma promoção.                                                  |

O menor preço apresentado é o menor preço observado pelo Takamiya (ou por fonte externa confiável explicitamente identificada), não um recorde histórico universal.

## 2. Novas promoções

| ID    | Regra de negócio                                                                                            |
| ----- | ----------------------------------------------------------------------------------------------------------- |
| RN006 | Toda nova promoção identificada deverá ser avaliada conforme as preferências dos usuários.                  |
| RN007 | O usuário poderá receber notificações de promoções consecutivas, independentemente do intervalo entre elas. |
| RN008 | O sistema deverá diferenciar uma nova promoção de uma promoção que permanece ativa.                         |
| RN009 | Uma promoção já existente e inalterada não deverá gerar notificações a cada verificação.                    |

## 3. Preferências de preço e desconto

| ID    | Regra de negócio                                                                                                                |
| ----- | ------------------------------------------------------------------------------------------------------------------------------- |
| RN010 | O usuário deverá poder consultar o preço atual e o menor preço registrado antes de definir suas preferências.                   |
| RN011 | O usuário poderá escolher receber alertas de qualquer desconto.                                                                 |
| RN012 | O usuário poderá estabelecer um preço máximo desejado.                                                                          |
| RN013 | No modo de preço desejado, o alerta deverá ser disparado quando o preço promocional for igual ou inferior ao valor configurado. |
| RN014 | As preferências deverão ser individuais para cada produto monitorado.                                                           |
| RN015 | O usuário poderá alterar suas preferências a qualquer momento.                                                                  |

| Modo           | Comportamento                                                    |
| -------------- | ---------------------------------------------------------------- |
| `ANY_DISCOUNT` | Qualquer promoção válida.                                        |
| `TARGET_PRICE` | Promoção válida cujo preço seja igual ou inferior ao preço-alvo. |

## 4. Promoções recorrentes

| ID    | Regra de negócio                                                                                         |
| ----- | -------------------------------------------------------------------------------------------------------- |
| RN016 | O encerramento de uma promoção deverá ser registrado.                                                    |
| RN017 | Uma promoção iniciada após o encerramento de outra deverá ser considerada uma nova ocorrência.           |
| RN018 | Promoções recorrentes poderão gerar novas notificações mesmo quando apresentarem o mesmo preço anterior. |
| RN019 | O sistema poderá sinalizar quando uma oferta possuir o mesmo valor de uma promoção anterior.             |
| RN020 | Uma oferta que estabelece um novo menor preço registrado deverá receber uma indicação diferenciada.      |

## 5. Biblioteca de jogos e múltiplas contas

| ID    | Regra de negócio                                                                                      |
| ----- | ----------------------------------------------------------------------------------------------------- |
| RN021 | Um usuário poderá vincular múltiplas contas de uma mesma plataforma.                                  |
| RN022 | Cada conta externa deverá ter sua propriedade validada individualmente.                               |
| RN023 | O sistema deverá importar os jogos das contas vinculadas quando os dados estiverem disponíveis.       |
| RN024 | O usuário poderá cadastrar jogos manualmente, independentemente da vinculação de contas.              |
| RN025 | O sistema deverá identificar a origem de cada jogo adquirido.                                         |
| RN026 | A sincronização automática não deverá apagar jogos cadastrados manualmente.                           |
| RN027 | O mesmo jogo adquirido em múltiplas contas da mesma loja não deverá gerar alertas duplicados de DLCs. |
| RN028 | DLCs registradas como adquiridas não deverão gerar notificações de compra para a respectiva loja.     |
| RN029 | O usuário poderá registrar manualmente DLCs adquiridas.                                               |
| RN030 | A indisponibilidade de dados sobre DLCs não deverá ser interpretada como ausência de propriedade.     |
| RN031 | O sistema poderá disponibilizar mecanismos de cadastro em lote de jogos.                              |

## 6. Diferenciação entre lojas

| ID    | Regra de negócio                                                                                                                      |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------- |
| RN032 | A propriedade de um jogo deverá estar associada à plataforma em que foi adquirido.                                                    |
| RN033 | A aquisição de um jogo em uma loja não deverá representar sua aquisição em outra.                                                     |
| RN034 | O usuário poderá monitorar um mesmo jogo em diferentes lojas.                                                                         |
| RN035 | Cada oferta deverá identificar explicitamente sua plataforma.                                                                         |
| RN036 | Os históricos de preços deverão ser separados por produto, loja, região e moeda.                                                      |
| RN037 | O usuário poderá selecionar quais lojas deseja monitorar.                                                                             |
| RN038 | O usuário poderá optar por receber ofertas de outras lojas mesmo quando já possui o jogo em uma delas.                                |
| RN039 | O monitoramento de DLCs deverá considerar a compatibilidade entre o jogo adquirido e a plataforma da DLC.                             |
| RN040 | Produtos de diferentes lojas somente deverão ser relacionados ao mesmo jogo quando sua correspondência for suficientemente confiável. |

## 7. Controle de notificações duplicadas

| ID    | Regra de negócio                                                                                                                      |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------- |
| RN041 | Usuários interessados na mesma oferta deverão ser agrupados em uma única notificação por canal, respeitando os limites do Discord.    |
| RN042 | Somente usuários cujas preferências sejam atendidas deverão ser mencionados.                                                          |
| RN043 | Uma oferta inalterada não deverá gerar novas notificações para usuários já notificados.                                               |
| RN044 | Uma redução adicional no preço promocional poderá gerar uma nova notificação.                                                         |
| RN045 | Um aumento no preço promocional não deverá gerar notificações de desconto.                                                            |
| RN046 | A reinicialização do sistema não deverá provocar o reenvio de notificações já registradas.                                            |
| RN047 | O histórico de notificações deverá permitir identificar individualmente quais usuários já foram notificados sobre determinada oferta. |

## 8. Tratamento de informações inconsistentes

| ID    | Regra de negócio                                                                         |
| ----- | ---------------------------------------------------------------------------------------- |
| RN048 | Somente informações consideradas válidas deverão atualizar o preço de um produto.        |
| RN049 | Em caso de falha externa, o último preço válido deverá ser preservado.                   |
| RN050 | Valores nulos ou ausentes não deverão ser interpretados como preço zero.                 |
| RN051 | Produtos com preço zero deverão ser validados antes de gerar notificações de gratuidade. |
| RN052 | Informações inconsistentes não deverão gerar notificações promocionais.                  |
| RN053 | Falhas temporárias deverão permitir novas tentativas com intervalos progressivos.        |
| RN054 | Preços desatualizados deverão ser identificados nas consultas dos usuários.              |
| RN055 | Uma consulta inválida não deverá ser interpretada como encerramento de uma promoção.     |
| RN056 | Produtos indisponíveis deverão possuir um estado diferente de produtos gratuitos.        |

## 9. Desvinculação de contas

| ID    | Regra de negócio                                                                                                            |
| ----- | --------------------------------------------------------------------------------------------------------------------------- |
| RN057 | O usuário deverá confirmar a desvinculação de uma conta externa.                                                            |
| RN058 | O usuário poderá escolher manter ou remover os jogos importados daquela conta.                                              |
| RN059 | Jogos mantidos deverão passar a ser considerados registros manuais.                                                         |
| RN060 | Jogos provenientes de outras contas vinculadas deverão ser preservados.                                                     |
| RN061 | Jogos cadastrados manualmente não deverão ser removidos durante a desvinculação.                                            |
| RN062 | A sincronização da conta deverá ser interrompida após sua desvinculação.                                                    |
| RN063 | Credenciais, identificadores vinculados e autorizações desnecessárias deverão ser removidos ou revogados, quando aplicável. |
| RN064 | A desvinculação não deverá remover automaticamente a lista de desejos.                                                      |

## 10. Saída do servidor Discord

| ID    | Regra de negócio                                                                                                                             |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| RN065 | O monitoramento individual deverá ser suspenso quando o usuário sair de todos os servidores autorizados.                                     |
| RN066 | O sistema deverá preservar os dados do usuário por sete dias após sua saída.                                                                 |
| RN067 | Caso o usuário retorne dentro do período de retenção, suas configurações deverão ser restauradas.                                            |
| RN068 | Após sete dias sem retorno, os dados pessoais deverão ser excluídos conforme a política de retenção.                                         |
| RN069 | O sistema não deverá realizar consultas exclusivamente destinadas a usuários suspensos.                                                      |
| RN070 | O usuário poderá solicitar a exclusão dos próprios dados antes do encerramento do período de retenção.                                       |
| RN071 | Informações compartilhadas do catálogo e histórico geral de preços deverão ser preservadas quando não estiverem associadas a dados pessoais. |
| RN072 | O sistema deverá verificar periodicamente quais registros ultrapassaram o prazo de retenção.                                                 |

O prazo vigente é de sete dias, substituindo a proposta preliminar de 30 dias. A suspensão ocorre somente após a saída de todos os servidores autorizados.

## 11. Sincronização automática

| ID    | Regra de negócio                                                                              |
| ----- | --------------------------------------------------------------------------------------------- |
| RN073 | A biblioteca das contas vinculadas deverá ser sincronizada automaticamente a cada 24 horas.   |
| RN074 | O usuário poderá solicitar uma sincronização manual.                                          |
| RN075 | Deverá existir um intervalo mínimo de 10 minutos entre solicitações manuais de sincronização. |
| RN076 | A sincronização deverá preservar os jogos cadastrados manualmente.                            |
| RN077 | Uma falha durante a sincronização não deverá excluir registros existentes.                    |
| RN078 | Contas suspensas ou desvinculadas não deverão ser sincronizadas.                              |
| RN079 | O sistema deverá registrar a data e o resultado da última sincronização.                      |
| RN080 | Novas DLCs relacionadas aos jogos monitorados deverão ser verificadas a cada 24 horas.        |

| Operação                     | Frequência                                  |
| ---------------------------- | ------------------------------------------- |
| Monitoramento de preços      | 60 minutos                                  |
| Sincronização de bibliotecas | 24 horas                                    |
| Descoberta de novas DLCs     | 24 horas                                    |
| Exclusão de dados expirados  | 24 horas                                    |
| Sincronização manual         | Sob demanda, intervalo mínimo de 10 minutos |

Execução interna planejada pelo NestJS Schedule, não pelo GitHub Actions.

## 12. Limites de utilização

| ID    | Regra de negócio                                                                                                                       |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------- |
| RN081 | Cada usuário poderá adicionar até 40 jogos à lista de desejos, independentemente do número de servidores autorizados de que participe. |
| RN082 | A biblioteca não possuirá um limite individual fixo de jogos cadastrados.                                                              |
| RN083 | Cada usuário poderá vincular até cinco contas por plataforma.                                                                          |
| RN084 | O sistema poderá monitorar inicialmente até 500 produtos distintos.                                                                    |
| RN085 | DLCs monitoradas deverão ser contabilizadas no limite global.                                                                          |
| RN086 | O cadastro manual em lote deverá aceitar até 50 jogos por operação.                                                                    |
| RN087 | Produtos monitorados por múltiplos usuários deverão ser contabilizados uma única vez por loja e região.                                |
| RN088 | Ao atingir um limite, o sistema deverá informar o usuário sem excluir registros existentes.                                            |
| RN089 | Os limites deverão ser configuráveis sem exigir alterações nas regras centrais do sistema.                                             |
| RN090 | Somente o responsável pela aplicação poderá alterar os limites globais.                                                                |

A capacidade global de 500 produtos é uma configuração inicial ainda não comprovada. Os limites devem ser respeitados também em reativações e operações concorrentes; a mesma consulta de produto/loja/região/moeda deve ser compartilhada.

## 13. Monitoramento de DLCs

| ID    | Regra de negócio                                                                                                             |
| ----- | ---------------------------------------------------------------------------------------------------------------------------- |
| RN091 | O usuário poderá selecionar o modo de monitoramento de DLCs individualmente para cada jogo.                                  |
| RN092 | O modo `ALL_DLCS` deverá monitorar todas as DLCs elegíveis do jogo.                                                          |
| RN093 | O modo `SELECTED_DLCS` deverá monitorar somente as DLCs selecionadas pelo usuário.                                           |
| RN094 | O modo `DISABLED` deverá desativar o monitoramento automático de DLCs daquele jogo.                                          |
| RN095 | DLCs comprovadamente adquiridas não deverão gerar alertas de compra.                                                         |
| RN096 | DLCs cuja propriedade seja desconhecida poderão gerar notificações com um aviso específico.                                  |
| RN097 | O usuário poderá registrar manualmente a propriedade de uma DLC.                                                             |
| RN098 | Novas DLCs deverão ser incorporadas ao monitoramento quando o modo `ALL_DLCS` estiver ativo, respeitando os limites globais. |
| RN099 | O modo `SELECTED_DLCS` não deverá incluir automaticamente novas DLCs.                                                        |
| RN100 | O monitoramento deverá considerar a compatibilidade entre a DLC e a plataforma do jogo base.                                 |
| RN101 | O usuário poderá alterar o modo de monitoramento a qualquer momento.                                                         |

Estados de propriedade: `OWNED` (não notificar compra), `NOT_OWNED` (notificar conforme preferências) e `UNKNOWN` (notificar com aviso). A importação da biblioteca não ativa automaticamente todas as DLCs. RN092 e RN098 são subordinadas aos limites individuais e globais.

## 14. Privacidade dos usuários

| ID    | Regra de negócio                                                                                             |
| ----- | ------------------------------------------------------------------------------------------------------------ |
| RN102 | A lista de desejos deverá ser privada por padrão.                                                            |
| RN103 | A biblioteca de jogos deverá ser privada por padrão.                                                         |
| RN104 | Os preços máximos desejados não deverão ser divulgados publicamente.                                         |
| RN105 | Notificações promocionais poderão ser publicadas no canal configurado.                                       |
| RN106 | Notificações públicas poderão mencionar os usuários interessados.                                            |
| RN107 | Consultas de informações pessoais deverão utilizar respostas privadas sempre que possível.                   |
| RN108 | Administradores do servidor não deverão possuir acesso às listas privadas de outros usuários através do bot. |
| RN109 | O usuário deverá poder solicitar a exclusão dos próprios dados.                                              |
| RN110 | Identificadores de contas externas não deverão ser divulgados desnecessariamente.                            |

Uma menção pública pode revelar interesse no jogo, embora as listas e preços-alvo permaneçam privados.

## 15. Permissões administrativas

| ID    | Regra de negócio                                                                                              |
| ----- | ------------------------------------------------------------------------------------------------------------- |
| RN111 | O sistema deverá possuir três níveis de responsabilidade.                                                     |
| RN112 | Usuários comuns poderão gerenciar exclusivamente seus próprios dados e preferências.                          |
| RN113 | Administradores poderão configurar os recursos do bot dentro dos respectivos servidores.                      |
| RN114 | Administradores não poderão modificar configurações globais da aplicação.                                     |
| RN115 | O desenvolvedor responsável poderá autorizar novos servidores.                                                |
| RN116 | O desenvolvedor responsável poderá gerenciar limites e integrações globais.                                   |
| RN117 | Operações administrativas deverão validar as permissões do solicitante.                                       |
| RN118 | A instalação do bot em um servidor não deverá representar automaticamente sua autorização de funcionamento.   |
| RN119 | Operações administrativas relevantes deverão ser registradas para auditoria.                                  |
| RN120 | Nenhum nível de permissão deverá conceder acesso indiscriminado a dados privados através dos comandos do bot. |

## 16. Complementos de limites (RN121–RN123)

| ID    | Regra de negócio — redação consolidada                                                                |
| ----- | ----------------------------------------------------------------------------------------------------- |
| RN121 | Cada usuário poderá monitorar até 80 DLCs, independentemente do servidor.                             |
| RN122 | Uma mesma DLC não deverá ser contabilizada repetidamente para o mesmo usuário e produto comercial.    |
| RN123 | A inclusão e a ativação de monitoramentos de DLCs deverão respeitar os limites individuais e globais. |

## 17. Catálogo, histórico e monitoramento (RN124–RN132)

> **Reconstrução para revisão:** o conteúdo das decisões foi recuperado do planejamento posterior e do SQL de referência. A atribuição individual dos IDs abaixo é provisória; não constitui transcrição literal da tabela original.

| ID provisório | Regra de negócio reconstruída                                                               |
| ------------- | ------------------------------------------------------------------------------------------- |
| RN124         | O catálogo interno deverá ser alimentado sob demanda.                                       |
| RN125         | O sistema não deverá importar integralmente o catálogo das lojas sem necessidade.           |
| RN126         | O histórico de preços observado deverá ser preservado por tempo indeterminado.              |
| RN127         | O histórico deverá registrar alterações relevantes, evitando registros redundantes.         |
| RN128         | O monitoramento deverá ser interrompido quando não houver usuários interessados no produto. |
| RN129         | A interrupção do monitoramento deverá preservar o histórico existente.                      |
| RN130         | O monitoramento deverá ser retomado quando houver novo interesse no produto.                |
| RN131         | Lacunas no histórico não deverão ser interpretadas como ausência de alterações de preço.    |
| RN132         | Ao retomar o monitoramento, o sistema deverá realizar uma nova consulta de preço.           |

## 18. Diretrizes de implementação recuperadas

- Histórico: registrar também a primeira observação após retomada, mesmo se o valor coincidir com o último preço registrado.
- Ao interromper monitoramento, fechar a observação promocional com `MONITORING_STOPPED`, sem afirmar que a promoção real terminou.
- Garantir limites e reativações sob transação; serializar registro de alertas e revalidar destinatários antes de enviar.
- Não remover registros necessários à deduplicação de promoções abertas. Não prometer entrega exatamente uma vez diante de falhas ambíguas de envio.
- Retenção de logs de 30 dias e notificações de 90 dias são propostas, não decisões definitivas; preservar a deduplicação necessária.

## Origem

Levantamento 00.6 (três partes), decisões posteriores de limites e modelagem, e SQL de referência do MVP. Consulte [requisitos funcionais](functional-requirements.md) e [requisitos não funcionais](non-functional-requirements.md).
