# Takamiya — Requisitos funcionais (RF)

**Consolidação:** 13/12/2026 — PD01–PD07 resolvidas e aprovadas · **Estado:** especificação de planejamento; implementação e aceitação por requisito ainda pendentes.

## Objetivo

Especificar o comportamento do sistema e orientar casos de uso, issues e testes. Os critérios abaixo são agrupados por módulo, conforme o levantamento original.

## Prioridades (MoSCoW)

| Prioridade | Significado                                 |
| ---------- | ------------------------------------------- |
| Must       | Obrigatório para o MVP                      |
| Should     | Importante, podendo ser entregue após o MVP |
| Could      | Complementar                                |
| Won't      | Fora do escopo atual                        |

**Total:** 90 requisitos — 40 Must, 40 Should e 10 Could. A entrega efetiva seguirá o roadmap e as regras de negócio consolidadas.

## Requisitos por módulo

### MOD-01 — Users

Gerenciamento da identidade, dos dados e das preferências dos usuários.

| ID    | Requisito                                                                     | Prioridade |
| ----- | ----------------------------------------------------------------------------- | ---------- |
| RF001 | Cadastrar automaticamente o usuário durante sua primeira interação com o bot. | Must       |
| RF002 | Identificar o usuário pelo seu identificador único do Discord.                | Must       |
| RF003 | Permitir consultar o perfil pessoal.                                          | Should     |
| RF004 | Permitir configurar preferências individuais.                                 | Should     |
| RF005 | Permitir solicitar a exclusão dos próprios dados.                             | Must       |

**Critérios de aceitação originais do módulo:**

- O cadastro não deverá exigir preenchimento manual.
- Interações posteriores não deverão gerar usuários duplicados.
- Um usuário não poderá alterar os dados privados de outro usuário.
- A exclusão deverá interromper os monitoramentos e remover os dados pessoais conforme a política de retenção.

### MOD-02 — Accounts

Gerenciamento das contas vinculadas a plataformas externas.

| ID    | Requisito                                                             | Prioridade |
| ----- | --------------------------------------------------------------------- | ---------- |
| RF006 | Permitir vincular múltiplas contas Steam.                             | Should     |
| RF007 | Validar a propriedade da conta vinculada por autenticação oficial.    | Should     |
| RF008 | Permitir desvincular contas, oferecendo opções de retenção dos jogos. | Should     |
| RF009 | Permitir consultar as contas vinculadas.                              | Should     |
| RF010 | Permitir sincronizar os dados disponíveis das contas vinculadas.      | Should     |
| RF011 | Permitir vincular uma conta Epic Games, caso tecnicamente viável.     | Could      |

**Critérios de aceitação originais do módulo:**

- O sistema nunca deverá solicitar ou armazenar senhas das plataformas.
- A vinculação Steam deverá comprovar a propriedade da conta.
- Dados privados não deverão ser acessados sem autorização.
- Falhas de autenticação deverão ser comunicadas ao usuário.

### MOD-03 — Guilds

Gerenciamento das configurações dos servidores Discord.

| ID    | Requisito                                                       | Prioridade |
| ----- | --------------------------------------------------------------- | ---------- |
| RF012 | Registrar os servidores autorizados a utilizar o bot.           | Must       |
| RF013 | Permitir configurar o canal de notificações.                    | Must       |
| RF014 | Permitir configurar canais específicos por categoria de alerta. | Should     |
| RF015 | Permitir configurar cargos para notificações coletivas.         | Should     |
| RF016 | Restringir comandos administrativos a usuários autorizados.     | Must       |
| RF017 | Permitir habilitar e desabilitar categorias de notificações.    | Should     |

**Critérios de aceitação originais do módulo:**

- Apenas usuários autorizados poderão modificar as configurações do servidor.
- O bot deverá verificar se possui permissão para enviar mensagens ao canal configurado.
- As configurações deverão permanecer armazenadas após reinicializações.

### MOD-04 — Catalog

Gerenciamento do catálogo de jogos, DLCs e produtos das lojas.

| ID    | Requisito                                              | Prioridade |
| ----- | ------------------------------------------------------ | ---------- |
| RF018 | Permitir pesquisar jogos pelo nome.                    | Must       |
| RF019 | Permitir localizar jogos pelo identificador da loja.   | Must       |
| RF020 | Permitir cadastrar jogos no catálogo interno.          | Must       |
| RF021 | Permitir consultar informações de um jogo.             | Must       |
| RF022 | Identificar as DLCs relacionadas a um jogo.            | Should     |
| RF023 | Diferenciar jogos base, DLCs, demos e outros produtos. | Should     |
| RF024 | Relacionar um mesmo jogo a diferentes lojas.           | Could      |

**Critérios de aceitação originais do módulo:**

- O usuário deverá conseguir selecionar o jogo correto quando existirem resultados semelhantes.
- Um mesmo produto não deverá ser duplicado dentro da mesma loja.
- O catálogo deverá preservar os identificadores externos de cada plataforma.

### MOD-05 — Wishlist

Gerenciamento das listas de desejos individuais.

| ID    | Requisito                                                                                                                                                                        | Prioridade |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RF025 | Adicionar produtos com identidade comercial confirmada à wishlist, informando promoções conhecidas ou indisponibilidade temporária do preço; bloquear identidade não confirmada. | Must       |
| RF026 | Permitir remover jogos da lista de desejos.                                                                                                                                      | Must       |
| RF027 | Permitir consultar a lista de desejos.                                                                                                                                           | Must       |
| RF028 | Permitir definir um preço máximo desejado.                                                                                                                                       | Must       |
| RF029 | Permitir selecionar entre qualquer desconto e preço máximo desejado.                                                                                                             | Must       |
| RF030 | Permitir alterar os critérios de monitoramento.                                                                                                                                  | Must       |
| RF031 | Permitir pausar o monitoramento de um jogo.                                                                                                                                      | Should     |
| RF032 | Permitir importar listas de desejos externas, quando disponíveis.                                                                                                                | Could      |
| RF033 | Permitir adicionar DLCs à lista de desejos.                                                                                                                                      | Should     |

**Critérios de aceitação originais do módulo:**

- Cada usuário deverá possuir sua própria lista.
- Um jogo não poderá ser cadastrado repetidamente na mesma lista para a mesma oferta monitorada.
- O usuário poderá modificar os critérios sem precisar remover o jogo.
- Jogos pausados não deverão gerar notificações.

### MOD-06 — Library

Gerenciamento dos jogos e conteúdos adquiridos pelos usuários.

| ID    | Requisito                                                               | Prioridade |
| ----- | ----------------------------------------------------------------------- | ---------- |
| RF034 | Permitir o cadastro manual de jogos adquiridos.                         | Should     |
| RF035 | Permitir remover jogos da biblioteca.                                   | Should     |
| RF036 | Permitir consultar a biblioteca pessoal.                                | Should     |
| RF037 | Permitir importar automaticamente a biblioteca Steam, quando acessível. | Should     |
| RF038 | Sincronizar automaticamente as bibliotecas a cada 24 horas.             | Should     |
| RF039 | Permitir registrar DLCs já adquiridas.                                  | Should     |
| RF040 | Identificar a propriedade das DLCs, incluindo o estado desconhecido.    | Should     |
| RF041 | Permitir selecionar o modo de monitoramento de DLCs.                    | Should     |
| RF042 | Permitir importar bibliotecas de outras plataformas, quando possível.   | Could      |

**Critérios de aceitação originais do módulo:**

- Jogos cadastrados manualmente não deverão ser removidos durante uma sincronização automática.
- DLCs identificadas como adquiridas não deverão gerar alertas de promoção.
- O sistema deverá distinguir dados importados de dados cadastrados manualmente.
- Falhas de acesso à biblioteca não deverão apagar informações existentes.

### MOD-07 — Pricing

Consulta, armazenamento e análise dos preços.

| ID    | Requisito                                                              | Prioridade |
| ----- | ---------------------------------------------------------------------- | ---------- |
| RF043 | Consultar o preço atual de um produto.                                 | Must       |
| RF044 | Consultar o preço original de um produto, quando disponível.           | Must       |
| RF045 | Identificar a porcentagem de desconto.                                 | Must       |
| RF046 | Consultar preços da região brasileira em reais.                        | Must       |
| RF047 | Armazenar alterações no histórico de preços.                           | Should     |
| RF048 | Permitir consultar o histórico de preços.                              | Should     |
| RF049 | Identificar o menor preço registrado pelo sistema.                     | Should     |
| RF050 | Comparar preços entre diferentes lojas.                                | Could      |
| RF051 | Identificar a data de encerramento de uma promoção, quando disponível. | Should     |

**Critérios de aceitação originais do módulo:**

- Valores monetários deverão ser apresentados em BRL.
- Preços indisponíveis não deverão ser interpretados como gratuitos.
- Os preços deverão estar associados à loja, região e moeda correspondentes.
- Informações de menor preço deverão distinguir o histórico registrado pelo Takamiya do histórico global.

### MOD-08 — Monitoring

Responsável pelas verificações automatizadas.

| ID    | Requisito                                                                           | Prioridade |
| ----- | ----------------------------------------------------------------------------------- | ---------- |
| RF052 | Executar verificações periódicas de preços.                                         | Must       |
| RF053 | Identificar alterações nos preços monitorados.                                      | Must       |
| RF054 | Identificar promoções que atendam aos critérios dos usuários.                       | Must       |
| RF055 | Compartilhar consultas de um mesmo produto entre usuários.                          | Must       |
| RF056 | Monitorar DLCs relacionadas à biblioteca dos usuários.                              | Should     |
| RF057 | Registrar falhas durante as verificações.                                           | Must       |
| RF058 | Realizar novas tentativas após falhas temporárias, respeitando os limites das APIs. | Must       |
| RF059 | Impedir execuções simultâneas desnecessárias do monitoramento.                      | Must       |
| RF060 | Permitir alterar o intervalo das verificações por configuração.                     | Should     |

**Critérios de aceitação originais do módulo:**

- A frequência inicial será de 60 minutos.
- Um produto deverá ser consultado apenas uma vez por loja, região e ciclo, sempre que possível.
- A falha de uma consulta não deverá interromper todas as demais.
- O monitoramento deverá voltar a funcionar após a reinicialização da aplicação.

### MOD-09 — Notifications

Gerenciamento do envio e histórico das notificações.

| ID    | Requisito                                                                             | Prioridade |
| ----- | ------------------------------------------------------------------------------------- | ---------- |
| RF061 | Notificar usuários sobre promoções da lista de desejos.                               | Must       |
| RF062 | Mencionar individualmente os usuários interessados.                                   | Must       |
| RF063 | Apresentar informações da promoção em embeds do Discord.                              | Must       |
| RF064 | Disponibilizar um link para a página oficial do produto.                              | Must       |
| RF065 | Evitar alertas duplicados, permitindo notificações de novas ocorrências promocionais. | Must       |
| RF066 | Registrar notificações enviadas.                                                      | Must       |
| RF067 | Notificar usuários sobre promoções de DLCs.                                           | Should     |
| RF068 | Permitir habilitar e desabilitar notificações pessoais.                               | Must       |
| RF069 | Agrupar usuários interessados na mesma promoção.                                      | Must       |
| RF070 | Permitir receber notificações por mensagem privada.                                   | Could      |
| RF071 | Notificar sobre novas reduções de preço durante uma promoção.                         | Should     |

**Critérios de aceitação originais do módulo:**

- As notificações deverão apresentar informações suficientes para identificar a oferta.
- Usuários sem interesse no produto não deverão ser mencionados.
- Uma promoção inalterada não deverá gerar notificações a cada ciclo.
- As menções deverão ser limitadas aos usuários e cargos explicitamente autorizados.

### MOD-10 — Discover

Monitoramento de novidades relacionadas ao universo dos jogos.

| ID    | Requisito                                                                        | Prioridade |
| ----- | -------------------------------------------------------------------------------- | ---------- |
| RF072 | Identificar jogos temporariamente gratuitos.                                     | Should     |
| RF073 | Diferenciar jogos gratuitos permanentes de ofertas temporárias.                  | Should     |
| RF074 | Notificar sobre lançamentos de jogos.                                            | Should     |
| RF075 | Notificar sobre lançamentos de DLCs.                                             | Should     |
| RF076 | Identificar novas demos disponíveis.                                             | Should     |
| RF077 | Notificar antes do encerramento de resgates gratuitos.                           | Could      |
| RF078 | Identificar aberturas de pré-venda.                                              | Could      |
| RF079 | Permitir consultar próximos lançamentos.                                         | Could      |
| RF080 | Diferenciar fins de semana gratuitos de jogos gratuitos para resgate permanente. | Should     |

**Critérios de aceitação originais do módulo:**

- Jogos gratuitos temporariamente deverão ser identificados corretamente.
- As notificações deverão apresentar o prazo de resgate, quando disponível.
- Lançamentos e demos deverão respeitar as preferências dos usuários ou do servidor.

## Requisitos complementares (RF081–RF090)

| ID    | Requisito                                                                    | Prioridade |
| ----- | ---------------------------------------------------------------------------- | ---------- |
| RF081 | Permitir cadastro manual de jogos em lote.                                   | Should     |
| RF082 | Suspender o monitoramento de usuários que saírem dos servidores autorizados. | Must       |
| RF083 | Restaurar configurações de usuários que retornarem dentro de sete dias.      | Must       |
| RF084 | Excluir dados pessoais após o encerramento do período de retenção.           | Must       |
| RF085 | Permitir configurar o monitoramento de ofertas em outras lojas.              | Could      |
| RF086 | Identificar ofertas que representam novos recordes de preço.                 | Should     |
| RF087 | Identificar promoções recorrentes.                                           | Should     |
| RF088 | Informar quando um limite de utilização for atingido.                        | Must       |
| RF089 | Permitir ao responsável autorizar ou revogar servidores.                     | Must       |
| RF090 | Permitir consultar a data e o resultado da última sincronização.             | Should     |

## Revisões e decisões vinculantes

- RF006, RF008, RF025, RF029, RF034, RF038, RF040, RF041, RF065 e RF069 incorporam as revisões de 00.6. RF069 passa de Should para Must.
- RF029 substitui o filtro obrigatório por porcentagem mínima pelos modos `ANY_DISCOUNT` e `TARGET_PRICE`. A porcentagem permanece informativa.
- RF025 admite preço temporariamente indisponível apenas com identidade comercial confirmada, informa a situação e permite novas consultas nos ciclos seguintes, sem presumir zero; promoção conhecida é informada na inclusão.
- Limites individuais: 40 produtos comerciais de jogos na wishlist e 80 produtos de DLC em cota independente por usuário, sem multiplicação por servidor. Lojas diferentes ocupam posições distintas. Itens pausados continuam ocupando cotas individuais. Limite global: 500 produtos comerciais distintos ativos, contados uma vez entre regiões/moedas, incluindo DLCs; orçamento de consultas por mercado controlado separadamente.
- Retenção pessoal: sete dias após saída de todos os servidores autorizados; exclusão antecipada sob solicitação.
- Catálogo sob demanda e histórico de preços preservado indefinidamente, com monitoramento interrompido quando não houver interessados.
- Integrações externas e metas de capacidade dependem de validação técnica; os requisitos não representam funcionalidades já entregues.

## Rastreabilidade

Relacionar cada RF a casos de uso, regras de negócio, issues e testes durante a implementação. Exemplo: RF025 → `AddGameToWishlistUseCase` → `/desejos adicionar` (comando planejado) → testes de inclusão e duplicidade.

## Origem

Levantamento 00.4 e revisão 00.6 enviados pelo responsável, com decisões posteriores sobre limites e catálogo. Consulte [regras de negócio](business-rules.md) e [requisitos não funcionais](non-functional-requirements.md).

## Complementos aprovados — PD04 e PD05

Total: **92 requisitos funcionais**. Os 90 IDs anteriores permanecem preservados; os dois novos requisitos distinguem o controle independente de menções e a recuperação de resultados ambíguos de simples habilitação de notificações ou deduplicação.

| ID    | Requisito                                                                                                                                   | Prioridade |
| ----- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RF091 | Permitir conceder e revogar consentimento explícito para menções públicas, independentemente da preferência geral de notificações.          | Must       |
| RF092 | Reconciliar resultados ambíguos de envio de notificações antes de reenviar, quando possível, registrando falhas e resultados inconclusivos. | Must       |

Critérios de aceitação planejados: revogação de consentimento deve impedir novas menções públicas; notifications_enabled não vale como consentimento. Envios devem ter reserva transacional, tentativas limitadas e registro de falhas/inconclusivos; não reenviar indiscriminadamente nem prometer exactly-once. Esses critérios não foram implementados. PD01–PD07 estão [resolvidas e aprovadas](business-rules.md#pd01-pd07).
