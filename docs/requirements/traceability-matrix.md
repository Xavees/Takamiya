# Takamiya — Matriz de rastreabilidade

**Etapa:** 01.12.9 · **Data:** 12/12/2026 · **Estado:** proposta para revisão, sem comprovação de implementação por requisito.

## 1. Objetivo e fontes

Relacionar individualmente 90 RF, 83 RNF e 132 RN aos responsáveis técnicos, decisões, diagramas e verificações planejadas. Os textos e prioridades abaixo vêm dos documentos consolidados, não de uma nova especificação.

- [RF](functional-requirements.md), [RNF](non-functional-requirements.md), [RN](business-rules.md).
- [ADRs](../adr/architecture-decisions.md), [diagramas](../diagrams/system-diagrams.md), [modelo de dados](../database/database-model.md).

## 2. Convenções

- Vínculos de grupo são candidatos à revisão, não garantias de relação direta de cada ID com todos os IDs do intervalo. Vínculos de ADR/diagrama incluem referências explícitas encontradas nos documentos e propostas por assunto.
- Versão é indicativa, especialmente em grupos com funcionalidades posteriores ao MVP. Prioridade original é preservada; Must não comprova entrega nem substitui o escopo aprovado.
- `P` = cobertura planejada, sem evidência individual conferida. `R` = redação/identificador a revisar. Nenhum teste, issue ou commit é inventado. O objetivo de verificação deriva do texto de cada linha; a modalidade é uma proposta.
- RN121–123 têm conteúdo recuperado; RN124–132 foram reconstruídas e exigem conferência. A aprovação do CI da fundação não comprova os requisitos de negócio.
- Para fechar cada item, registrar issue real, caso de uso, caminho/nome de teste real, execução/commit e resultado. Para requisitos qualitativos, anexar medição ou revisão pertinente. Não marcar implementado apenas por existir um diagrama.

## 3. Requisitos funcionais (90)

| ID | Requisito / objetivo de aceitação | Prioridade | Módulo | Versão indicativa | ADRs | Diagramas | RNs candidatas | Verificação proposta | Estado |
|---|---|---|---|---|---|---|---|---|---|
| RF001 | Cadastrar automaticamente o usuário durante sua primeira interação com o bot. | Must | Users | 0.1 | ADR-005, ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN065–072, RN102–110, RN112 | Unitário + integração; E2E se houver interação Discord | P |
| RF002 | Identificar o usuário pelo seu identificador único do Discord. | Must | Users | 0.1 | ADR-005, ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN065–072, RN102–110, RN112 | Unitário + integração; E2E se houver interação Discord | P |
| RF003 | Permitir consultar o perfil pessoal. | Should | Users | 0.1 | ADR-005, ADR-014 | DIA002, DIA005, DIA006 | RN065–072, RN102–110, RN112 | Unitário + integração; E2E se houver interação Discord | P |
| RF004 | Permitir configurar preferências individuais. | Should | Users | 0.1 | ADR-005, ADR-014 | DIA002, DIA005, DIA006 | RN065–072, RN102–110, RN112 | Unitário + integração; E2E se houver interação Discord | P |
| RF005 | Permitir solicitar a exclusão dos próprios dados. | Must | Users | 0.1 | ADR-005, ADR-014 | DIA002, DIA005, DIA006 | RN065–072, RN102–110, RN112 | Unitário + integração; E2E se houver interação Discord | P |
| RF006 | Permitir vincular múltiplas contas Steam. | Should | Accounts | 0.4 / 0.8 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–031, RN057–064, RN073–079, RN083 | Unitário + integração; E2E se houver interação Discord | P |
| RF007 | Validar a propriedade da conta vinculada por autenticação oficial. | Should | Accounts | 0.4 / 0.8 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–031, RN057–064, RN073–079, RN083 | Unitário + integração; E2E se houver interação Discord | P |
| RF008 | Permitir desvincular contas, oferecendo opções de retenção dos jogos. | Should | Accounts | 0.4 / 0.8 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–031, RN057–064, RN073–079, RN083 | Unitário + integração; E2E se houver interação Discord | P |
| RF009 | Permitir consultar as contas vinculadas. | Should | Accounts | 0.4 / 0.8 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–031, RN057–064, RN073–079, RN083 | Unitário + integração; E2E se houver interação Discord | P |
| RF010 | Permitir sincronizar os dados disponíveis das contas vinculadas. | Should | Accounts | 0.4 / 0.8 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–031, RN057–064, RN073–079, RN083 | Unitário + integração; E2E se houver interação Discord | P |
| RF011 | Permitir vincular uma conta Epic Games, caso tecnicamente viável. | Could | Accounts | 0.4 / 0.8 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–031, RN057–064, RN073–079, RN083 | Unitário + integração; E2E se houver interação Discord | P |
| RF012 | Registrar os servidores autorizados a utilizar o bot. | Must | Guilds | 0.1 / posterior | ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN111–120 | Unitário + integração; E2E se houver interação Discord | P |
| RF013 | Permitir configurar o canal de notificações. | Must | Guilds | 0.1 / posterior | ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN111–120 | Unitário + integração; E2E se houver interação Discord | P |
| RF014 | Permitir configurar canais específicos por categoria de alerta. | Should | Guilds | 0.1 / posterior | ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN111–120 | Unitário + integração; E2E se houver interação Discord | P |
| RF015 | Permitir configurar cargos para notificações coletivas. | Should | Guilds | 0.1 / posterior | ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN111–120 | Unitário + integração; E2E se houver interação Discord | P |
| RF016 | Restringir comandos administrativos a usuários autorizados. | Must | Guilds | 0.1 / posterior | ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN111–120 | Unitário + integração; E2E se houver interação Discord | P |
| RF017 | Permitir habilitar e desabilitar categorias de notificações. | Should | Guilds | 0.1 / posterior | ADR-014 | DIA001, DIA002, DIA005, DIA006 | RN111–120 | Unitário + integração; E2E se houver interação Discord | P |
| RF018 | Permitir pesquisar jogos pelo nome. | Must | Catalog | 0.2 / posterior | ADR-003, ADR-012, ADR-018 | DIA001, DIA004, DIA005, DIA006 | RN032–040, RN124–125 | Unitário + integração; E2E se houver interação Discord | P |
| RF019 | Permitir localizar jogos pelo identificador da loja. | Must | Catalog | 0.2 / posterior | ADR-003, ADR-012, ADR-018 | DIA001, DIA004, DIA005, DIA006 | RN032–040, RN124–125 | Unitário + integração; E2E se houver interação Discord | P |
| RF020 | Permitir cadastrar jogos no catálogo interno. | Must | Catalog | 0.2 / posterior | ADR-003, ADR-012, ADR-018 | DIA001, DIA004, DIA005, DIA006 | RN032–040, RN124–125 | Unitário + integração; E2E se houver interação Discord | P |
| RF021 | Permitir consultar informações de um jogo. | Must | Catalog | 0.2 / posterior | ADR-003, ADR-012, ADR-018 | DIA001, DIA004, DIA005, DIA006 | RN032–040, RN124–125 | Unitário + integração; E2E se houver interação Discord | P |
| RF022 | Identificar as DLCs relacionadas a um jogo. | Should | Catalog | 0.2 / posterior | ADR-003, ADR-012, ADR-018 | DIA004, DIA005, DIA006 | RN032–040, RN124–125 | Unitário + integração; E2E se houver interação Discord | P |
| RF023 | Diferenciar jogos base, DLCs, demos e outros produtos. | Should | Catalog | 0.2 / posterior | ADR-003, ADR-012, ADR-018 | DIA004, DIA005, DIA006 | RN032–040, RN124–125 | Unitário + integração; E2E se houver interação Discord | P |
| RF024 | Relacionar um mesmo jogo a diferentes lojas. | Could | Catalog | 0.2 / posterior | ADR-003, ADR-012, ADR-018 | DIA004, DIA005, DIA006 | RN032–040, RN124–125 | Unitário + integração; E2E se houver interação Discord | P |
| RF025 | Adicionar jogos à lista de desejos e informar imediatamente sobre promoções existentes. | Must | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF026 | Permitir remover jogos da lista de desejos. | Must | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF027 | Permitir consultar a lista de desejos. | Must | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF028 | Permitir definir um preço máximo desejado. | Must | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF029 | Permitir selecionar entre qualquer desconto e preço máximo desejado. | Must | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF030 | Permitir alterar os critérios de monitoramento. | Must | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF031 | Permitir pausar o monitoramento de um jogo. | Should | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF032 | Permitir importar listas de desejos externas, quando disponíveis. | Could | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF033 | Permitir adicionar DLCs à lista de desejos. | Should | Wishlist | 0.3 / posterior | ADR-006, ADR-011, ADR-018 | DIA002, DIA005, DIA006, DIA007 | RN001–015, RN081, RN088–089 | Unitário + integração; E2E se houver interação Discord | P |
| RF034 | Permitir o cadastro manual de jogos adquiridos. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF035 | Permitir remover jogos da biblioteca. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF036 | Permitir consultar a biblioteca pessoal. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF037 | Permitir importar automaticamente a biblioteca Steam, quando acessível. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF038 | Sincronizar automaticamente as bibliotecas a cada 24 horas. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF039 | Permitir registrar DLCs já adquiridas. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF040 | Identificar a propriedade das DLCs, incluindo o estado desconhecido. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF041 | Permitir selecionar o modo de monitoramento de DLCs. | Should | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF042 | Permitir importar bibliotecas de outras plataformas, quando possível. | Could | Library | 0.4 / 0.5 | ADR-003, ADR-012, ADR-014 | DIA002, DIA004 | RN021–040, RN057–064, RN073–080, RN091–101 | Unitário + integração; E2E se houver interação Discord | P |
| RF043 | Consultar o preço atual de um produto. | Must | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA001, DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF044 | Consultar o preço original de um produto, quando disponível. | Must | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA001, DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF045 | Identificar a porcentagem de desconto. | Must | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA001, DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF046 | Consultar preços da região brasileira em reais. | Must | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA001, DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF047 | Armazenar alterações no histórico de preços. | Should | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF048 | Permitir consultar o histórico de preços. | Should | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF049 | Identificar o menor preço registrado pelo sistema. | Should | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF050 | Comparar preços entre diferentes lojas. | Could | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF051 | Identificar a data de encerramento de uma promoção, quando disponível. | Should | Pricing | 0.2 / 0.7 | ADR-003, ADR-011, ADR-012, ADR-018 | DIA005, DIA006, DIA008, DIA010 | RN003–004, RN016–020, RN036, RN048–056, RN126–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF052 | Executar verificações periódicas de preços. | Must | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF053 | Identificar alterações nos preços monitorados. | Must | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF054 | Identificar promoções que atendam aos critérios dos usuários. | Must | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF055 | Compartilhar consultas de um mesmo produto entre usuários. | Must | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF056 | Monitorar DLCs relacionadas à biblioteca dos usuários. | Should | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF057 | Registrar falhas durante as verificações. | Must | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF058 | Realizar novas tentativas após falhas temporárias, respeitando os limites das APIs. | Must | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF059 | Impedir execuções simultâneas desnecessárias do monitoramento. | Must | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF060 | Permitir alterar o intervalo das verificações por configuração. | Should | Monitoring | 0.3 / 0.5 | ADR-003, ADR-008, ADR-009, ADR-018 | DIA004, DIA005, DIA008, DIA010 | RN006–009, RN048–056, RN084–090, RN128–132 | Unitário + integração; E2E se houver interação Discord | P |
| RF061 | Notificar usuários sobre promoções da lista de desejos. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA001, DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF062 | Mencionar individualmente os usuários interessados. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA001, DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF063 | Apresentar informações da promoção em embeds do Discord. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA001, DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF064 | Disponibilizar um link para a página oficial do produto. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA001, DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF065 | Evitar alertas duplicados, permitindo notificações de novas ocorrências promocionais. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF066 | Registrar notificações enviadas. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF067 | Notificar usuários sobre promoções de DLCs. | Should | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF068 | Permitir habilitar e desabilitar notificações pessoais. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA002, DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF069 | Agrupar usuários interessados na mesma promoção. | Must | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF070 | Permitir receber notificações por mensagem privada. | Could | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF071 | Notificar sobre novas reduções de preço durante uma promoção. | Should | Notifications | 0.3 / posterior | ADR-007, ADR-014 | DIA005, DIA006, DIA009, DIA011 | RN041–047, RN102–110 | Unitário + integração; E2E se houver interação Discord | P |
| RF072 | Identificar jogos temporariamente gratuitos. | Should | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF073 | Diferenciar jogos gratuitos permanentes de ofertas temporárias. | Should | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF074 | Notificar sobre lançamentos de jogos. | Should | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF075 | Notificar sobre lançamentos de DLCs. | Should | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF076 | Identificar novas demos disponíveis. | Should | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF077 | Notificar antes do encerramento de resgates gratuitos. | Could | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF078 | Identificar aberturas de pré-venda. | Could | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF079 | Permitir consultar próximos lançamentos. | Could | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF080 | Diferenciar fins de semana gratuitos de jogos gratuitos para resgate permanente. | Should | Discover | 0.6 | ADR-003, ADR-012 | DIA001, DIA004 | RN048–056 | Contrato da fonte + integração futura | P |
| RF081 | Permitir cadastro manual de jogos em lote. | Should | Library | 0.4 | ADR-015 | DIA002 | RN031, RN086 | Unitário + integração; E2E se houver interação Discord | P |
| RF082 | Suspender o monitoramento de usuários que saírem dos servidores autorizados. | Must | Users / Guilds | 0.1–0.3 | ADR-014 | DIA002, DIA005, DIA006 | RN065–072 | Unitário + integração; E2E se houver interação Discord | P |
| RF083 | Restaurar configurações de usuários que retornarem dentro de sete dias. | Must | Users / Guilds | 0.1–0.3 | ADR-014 | DIA002, DIA005, DIA006 | RN065–072 | Unitário + integração; E2E se houver interação Discord | P |
| RF084 | Excluir dados pessoais após o encerramento do período de retenção. | Must | Users / Guilds | 0.1–0.3 | ADR-014 | DIA002, DIA005, DIA006 | RN065–072 | Unitário + integração; E2E se houver interação Discord | P |
| RF085 | Permitir configurar o monitoramento de ofertas em outras lojas. | Could | Wishlist / Catalog | 0.8 | ADR-012 | DIA002, DIA004, DIA005 | RN032–040 | Unitário + integração; E2E se houver interação Discord | P |
| RF086 | Identificar ofertas que representam novos recordes de preço. | Should | Pricing / Notifications | 0.3 / 0.7 | ADR-007, ADR-018 | DIA002, DIA005, DIA008, DIA010 | RN016–020 | Unitário + integração; E2E se houver interação Discord | P |
| RF087 | Identificar promoções recorrentes. | Should | Pricing / Notifications | 0.3 / 0.7 | ADR-007, ADR-018 | DIA002, DIA005, DIA008, DIA010 | RN016–020 | Unitário + integração; E2E se houver interação Discord | P |
| RF088 | Informar quando um limite de utilização for atingido. | Must | Wishlist / Monitoring | 0.3 | ADR-008, ADR-015 | DIA002, DIA005, DIA007, DIA008 | RN081–090, RN121–123 | Unitário + integração; E2E se houver interação Discord | P |
| RF089 | Permitir ao responsável autorizar ou revogar servidores. | Must | Guilds | 0.1 | ADR-014 | DIA002, DIA005 | RN115, RN118 | Unitário + integração; E2E se houver interação Discord | P |
| RF090 | Permitir consultar a data e o resultado da última sincronização. | Should | Accounts / Library | 0.4 | ADR-003, ADR-009 | DIA004 | RN073–079 | Unitário + integração; E2E se houver interação Discord | P |

## 4. Requisitos não funcionais (83)

| ID | Requisito / objetivo de verificação | Prioridade | Responsável | ADRs | Diagramas | Verificação proposta | Estado |
|---|---|---|---|---|---|---|---|
| RNF001 | Tokens, senhas e chaves de API deverão ser armazenados de maneira segura. | Must | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF002 | Informações sensíveis não deverão ser versionadas no Git. | Must | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF003 | Todas as entradas externas deverão ser validadas. | Must | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF004 | Comandos administrativos deverão possuir controle de autorização. | Must | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF005 | Consultas ao banco deverão utilizar parâmetros seguros contra SQL Injection. | Must | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF006 | O bot deverá solicitar somente as permissões necessárias no Discord. | Must | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF007 | As dependências deverão ser verificadas periodicamente quanto a vulnerabilidades. | Should | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF008 | As comunicações HTTP externas deverão utilizar HTTPS. | Must | Config / Discord / persistência / HTTP | ADR-001, ADR-003, ADR-013, ADR-014 | DIA003, DIA004, DIA012 | Revisão de segurança + integração negativa | P |
| RNF009 | O sistema deverá armazenar somente os dados necessários ao funcionamento. | Must | Users / Accounts / Notifications | ADR-014 | DIA002, DIA005, DIA006, DIA009 | Privacidade, autorização e retenção | P |
| RNF010 | O tratamento de dados pessoais deverá respeitar a LGPD. | Must | Users / Accounts / Notifications | ADR-014 | DIA002, DIA005, DIA006, DIA009 | Privacidade, autorização e retenção | P |
| RNF011 | Dados privados não deverão ser exibidos publicamente sem autorização. | Must | Users / Accounts / Notifications | ADR-014 | DIA002, DIA005, DIA006, DIA009 | Privacidade, autorização e retenção | P |
| RNF012 | O sistema não deverá armazenar senhas de contas externas. | Must | Users / Accounts / Notifications | ADR-014 | DIA002, DIA005, DIA006, DIA009 | Privacidade, autorização e retenção | P |
| RNF013 | O sistema deverá possuir uma política de privacidade documentada. | Must | Users / Accounts / Notifications | ADR-014 | DIA002, DIA005, DIA006, DIA009 | Privacidade, autorização e retenção | P |
| RNF014 | Os dados pessoais deverão ser excluídos conforme a política de retenção estabelecida. | Must | Users / Accounts / Notifications | ADR-014 | DIA002, DIA005, DIA006, DIA009 | Privacidade, autorização e retenção | P |
| RNF015 | O bot deverá responder ou confirmar o recebimento de uma interação em até 3 segundos. | Must | Discord / HTTP / Monitoring | ADR-003, ADR-005, ADR-008 | DIA004, DIA007, DIA008 | Medição de latência, timeout e carga | P |
| RNF016 | Operações internas simples deverão possuir tempo de resposta de até 1 segundo em condições normais. | Should | Discord / HTTP / Monitoring | ADR-003, ADR-005, ADR-008 | DIA004, DIA007, DIA008 | Medição de latência, timeout e carga | P |
| RNF017 | Consultas externas deverão possuir tempo limite de execução configurável. | Must | Discord / HTTP / Monitoring | ADR-003, ADR-005, ADR-008 | DIA004, DIA007, DIA008 | Medição de latência, timeout e carga | P |
| RNF018 | Operações de monitoramento não deverão bloquear os comandos dos usuários. | Must | Discord / HTTP / Monitoring | ADR-003, ADR-005, ADR-008 | DIA004, DIA007, DIA008 | Medição de latência, timeout e carga | P |
| RNF019 | Consultas repetidas deverão ser evitadas sempre que possível. | Must | Discord / HTTP / Monitoring | ADR-003, ADR-005, ADR-008 | DIA004, DIA007, DIA008 | Medição de latência, timeout e carga | P |
| RNF020 | Listagens extensas deverão utilizar paginação. | Should | Discord / HTTP / Monitoring | ADR-003, ADR-005, ADR-008 | DIA004, DIA007, DIA008 | Medição de latência, timeout e carga | P |
| RNF021 | O sistema deverá ser projetado para operar continuamente, 24 horas por dia. | Must | Infraestrutura / Monitoring | ADR-009, ADR-010 | DIA003, DIA008, DIA012 | Reinício, falhas e disponibilidade observada | P |
| RNF022 | A aplicação deverá reiniciar automaticamente após falhas inesperadas, quando suportado pela hospedagem. | Must | Infraestrutura / Monitoring | ADR-009, ADR-010 | DIA003, DIA008, DIA012 | Reinício, falhas e disponibilidade observada | P |
| RNF023 | O monitoramento deverá ser retomado após reinicializações. | Must | Infraestrutura / Monitoring | ADR-009, ADR-010 | DIA003, DIA008, DIA012 | Reinício, falhas e disponibilidade observada | P |
| RNF024 | A indisponibilidade de uma loja não deverá interromper as demais funcionalidades. | Must | Infraestrutura / Monitoring | ADR-009, ADR-010 | DIA003, DIA008, DIA012 | Reinício, falhas e disponibilidade observada | P |
| RNF025 | O sistema deverá buscar disponibilidade mensal mínima de 99%. | Should | Infraestrutura / Monitoring | ADR-009, ADR-010 | DIA003, DIA008, DIA012 | Reinício, falhas e disponibilidade observada | P |
| RNF026 | Operações críticas deverão preservar a integridade dos dados. | Must | Persistência / Notifications | ADR-006, ADR-007, ADR-016, ADR-017 | DIA006, DIA009, DIA011, DIA012 | Integridade, transações, backup e restauração | P |
| RNF027 | Operações repetidas não deverão gerar registros indevidamente duplicados. | Must | Persistência / Notifications | ADR-006, ADR-007, ADR-016, ADR-017 | DIA006, DIA009, DIA011, DIA012 | Integridade, transações, backup e restauração | P |
| RNF028 | Falhas temporárias em integrações deverão possuir mecanismos de recuperação. | Must | Persistência / Notifications | ADR-006, ADR-007, ADR-016, ADR-017 | DIA006, DIA009, DIA011, DIA012 | Integridade, transações, backup e restauração | P |
| RNF029 | O sistema deverá utilizar transações quando necessário. | Must | Persistência / Notifications | ADR-006, ADR-007, ADR-016, ADR-017 | DIA006, DIA009, DIA011, DIA012 | Integridade, transações, backup e restauração | P |
| RNF030 | O banco de dados deverá possuir uma estratégia de backup. | Must | Persistência / Notifications | ADR-006, ADR-007, ADR-016, ADR-017 | DIA006, DIA009, DIA011, DIA012 | Integridade, transações, backup e restauração | P |
| RNF031 | O processo de restauração dos backups deverá ser documentado e testado. | Should | Persistência / Notifications | ADR-006, ADR-007, ADR-016, ADR-017 | DIA006, DIA009, DIA011, DIA012 | Integridade, transações, backup e restauração | P |
| RNF032 | O sistema deverá atender inicialmente um servidor com até 50 membros. | Must | Transversal / Monitoring | ADR-001, ADR-003, ADR-008, ADR-015 | DIA003, DIA004, DIA008 | Teste de carga e extensibilidade | P |
| RNF033 | O sistema deverá suportar pelo menos cinco usuários utilizando comandos simultaneamente. | Must | Transversal / Monitoring | ADR-001, ADR-003, ADR-008, ADR-015 | DIA003, DIA004, DIA008 | Teste de carga e extensibilidade | P |
| RNF034 | O sistema deverá suportar inicialmente 500 produtos distintos monitorados por ciclo. | Should | Transversal / Monitoring | ADR-001, ADR-003, ADR-008, ADR-015 | DIA003, DIA004, DIA008 | Teste de carga e extensibilidade | P |
| RNF035 | A arquitetura deverá permitir atender múltiplos servidores futuramente. | Should | Transversal / Monitoring | ADR-001, ADR-003, ADR-008, ADR-015 | DIA003, DIA004, DIA008 | Teste de carga e extensibilidade | P |
| RNF036 | Novas integrações deverão poder ser adicionadas sem reconstruir as regras centrais do sistema. | Must | Transversal / Monitoring | ADR-001, ADR-003, ADR-008, ADR-015 | DIA003, DIA004, DIA008 | Teste de carga e extensibilidade | P |
| RNF037 | O sistema deverá adotar uma arquitetura monolítica modular. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF038 | O código deverá respeitar os princípios da Clean Architecture. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF039 | Os princípios SOLID deverão ser aplicados quando pertinentes. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF040 | O projeto deverá utilizar TypeScript com modo estrito habilitado. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-005, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF041 | O código-fonte deverá utilizar nomenclaturas em inglês. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF042 | Decisões arquiteturais relevantes deverão ser documentadas em ADRs. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF043 | O projeto deverá possuir análise estática automatizada. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF044 | Alterações no banco de dados deverão ser versionadas por migrations. | Must | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-006, ADR-013, ADR-015, ADR-016, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF045 | Trechos de código complexos deverão possuir documentação técnica adequada. | Should | Arquitetura / CI / persistência | ADR-001, ADR-002, ADR-004, ADR-013, ADR-015, ADR-017 | DIA003, DIA004, DIA012 | Revisão de código, análise estática e migrations | P |
| RNF046 | Integrações externas deverão ser isoladas por interfaces e adaptadores. | Must | Adaptadores externos | ADR-003, ADR-012 | DIA001, DIA004, DIA008 | Contratos, mocks e revisão de termos | P |
| RNF047 | Dados provenientes de diferentes lojas deverão ser normalizados internamente. | Must | Adaptadores externos | ADR-003, ADR-012 | DIA001, DIA004, DIA008 | Contratos, mocks e revisão de termos | P |
| RNF048 | O sistema deverá respeitar os limites de requisições das APIs externas. | Must | Adaptadores externos | ADR-003, ADR-012 | DIA001, DIA004, DIA008 | Contratos, mocks e revisão de termos | P |
| RNF049 | As integrações deverão respeitar os termos de utilização das plataformas. | Must | Adaptadores externos | ADR-003, ADR-012 | DIA001, DIA004, DIA008 | Contratos, mocks e revisão de termos | P |
| RNF050 | Cada plataforma deverá implementar somente as capacidades que disponibiliza. | Must | Adaptadores externos | ADR-003, ADR-012 | DIA001, DIA004, DIA008 | Contratos, mocks e revisão de termos | P |
| RNF051 | Alterações em APIs externas deverão exigir preferencialmente modificações apenas nos respectivos adaptadores. | Should | Adaptadores externos | ADR-003, ADR-012 | DIA001, DIA004, DIA008 | Contratos, mocks e revisão de termos | P |
| RNF052 | A interface deverá utilizar português brasileiro. | Must | Discord Adapter | ADR-005, ADR-014 | DIA002, DIA007, DIA009 | Interação, mensagens e acessibilidade | P |
| RNF053 | Os comandos deverão utilizar Slash Commands do Discord. | Must | Discord Adapter | ADR-005, ADR-014 | DIA002, DIA007, DIA009 | Interação, mensagens e acessibilidade | P |
| RNF054 | Mensagens de erro deverão ser compreensíveis para usuários não técnicos. | Must | Discord Adapter | ADR-005, ADR-014 | DIA002, DIA007, DIA009 | Interação, mensagens e acessibilidade | P |
| RNF055 | Notificações deverão possuir formatação visual padronizada. | Must | Discord Adapter | ADR-005, ADR-014 | DIA002, DIA007, DIA009 | Interação, mensagens e acessibilidade | P |
| RNF056 | O sistema deverá utilizar botões e menus quando facilitarem a interação. | Should | Discord Adapter | ADR-005, ADR-014 | DIA002, DIA007, DIA009 | Interação, mensagens e acessibilidade | P |
| RNF057 | Informações relevantes deverão ser compreensíveis sem depender exclusivamente de cores. | Must | Discord Adapter | ADR-005, ADR-014 | DIA002, DIA007, DIA009 | Interação, mensagens e acessibilidade | P |
| RNF058 | As regras de negócio deverão permitir testes isolados. | Must | Testes / CI | ADR-002, ADR-013 | DIA004, DIA012 | Unitário, integração, E2E e cobertura | P |
| RNF059 | O sistema deverá possuir testes unitários. | Must | Testes / CI | ADR-002, ADR-013 | DIA004, DIA012 | Unitário, integração, E2E e cobertura | P |
| RNF060 | O sistema deverá possuir testes de integração. | Must | Testes / CI | ADR-002, ADR-013 | DIA004, DIA012 | Unitário, integração, E2E e cobertura | P |
| RNF061 | Integrações externas deverão permitir a utilização de mocks e fakes. | Must | Testes / CI | ADR-002, ADR-013 | DIA004, DIA012 | Unitário, integração, E2E e cobertura | P |
| RNF062 | Os testes deverão ser executados automaticamente pelo CI. | Must | Testes / CI | ADR-002, ADR-013 | DIA004, DIA012 | Unitário, integração, E2E e cobertura | P |
| RNF063 | O domínio e os casos de uso deverão buscar cobertura de código mínima de 80% em linhas. | Should | Testes / CI | ADR-002, ADR-013 | DIA004, DIA012 | Unitário, integração, E2E e cobertura | P |
| RNF064 | Testes automatizados não deverão modificar dados de produção. | Must | Testes / CI | ADR-002, ADR-013 | DIA004, DIA012 | Unitário, integração, E2E e cobertura | P |
| RNF065 | O sistema deverá produzir logs estruturados. | Must | Logging / Monitoring | ADR-008, ADR-009, ADR-014 | DIA008, DIA012 | Inspeção de logs e falhas controladas | P |
| RNF066 | Erros deverão possuir informações suficientes para investigação. | Must | Logging / Monitoring | ADR-008, ADR-009, ADR-014 | DIA008, DIA012 | Inspeção de logs e falhas controladas | P |
| RNF067 | Logs não deverão expor informações sensíveis. | Must | Logging / Monitoring | ADR-008, ADR-009, ADR-014 | DIA008, DIA012 | Inspeção de logs e falhas controladas | P |
| RNF068 | O sistema deverá registrar a duração e o resultado dos ciclos de monitoramento. | Must | Logging / Monitoring | ADR-008, ADR-009, ADR-014 | DIA008, DIA012 | Inspeção de logs e falhas controladas | P |
| RNF069 | O sistema deverá permitir verificar seu estado operacional. | Should | Logging / Monitoring | ADR-008, ADR-009, ADR-014 | DIA008, DIA012 | Inspeção de logs e falhas controladas | P |
| RNF070 | Os logs deverão possuir uma política de rotação e retenção. | Must | Logging / Monitoring | ADR-008, ADR-009, ADR-014 | DIA008, DIA012 | Inspeção de logs e falhas controladas | P |
| RNF071 | A aplicação deverá ser executável em containers Docker. | Must | Infraestrutura | ADR-005, ADR-006, ADR-010 | DIA003, DIA012 | Build, execução e portabilidade | P |
| RNF072 | As configurações de ambiente deverão ser externalizadas. | Must | Infraestrutura | ADR-005, ADR-006, ADR-010 | DIA003, DIA012 | Build, execução e portabilidade | P |
| RNF073 | O sistema não deverá depender diretamente de serviços exclusivos de um provedor de hospedagem. | Must | Infraestrutura | ADR-005, ADR-006, ADR-010 | DIA003, DIA012 | Build, execução e portabilidade | P |
| RNF074 | A aplicação deverá ser compatível com ambientes Linux ARM64 e AMD64, após validação. | Should | Infraestrutura | ADR-005, ADR-006, ADR-010 | DIA003, DIA012 | Build, execução e portabilidade | P |
| RNF075 | O ambiente de desenvolvimento deverá ser reproduzível por DevContainer. | Must | Infraestrutura | ADR-005, ADR-006, ADR-010 | DIA003, DIA012 | Build, execução e portabilidade | P |
| RNF076 | O sistema deverá operar com orçamento mensal de R$ 0,00. | Must | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |
| RNF077 | O sistema não deverá depender de APIs obrigatoriamente pagas. | Must | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |
| RNF078 | Consultas externas deverão ser centralizadas para evitar desperdício de recursos. | Must | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |
| RNF079 | O sistema deverá limitar a quantidade de requisições externas simultâneas. | Must | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |
| RNF080 | O armazenamento de históricos deverá evitar registros redundantes. | Must | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |
| RNF081 | O sistema deverá possuir limites configuráveis de consumo de recursos. | Should | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |
| RNF082 | A aplicação deverá buscar consumo de memória inferior a 256 MB em condições normais, desconsiderando o PostgreSQL. | Should | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |
| RNF083 | O sistema não deverá contratar ou ativar automaticamente recursos pagos. | Must | Infraestrutura / Monitoring | ADR-004, ADR-008, ADR-010, ADR-015, ADR-018 | DIA003, DIA008, DIA012 | Medição de consumo e revisão de custos | P |

## 5. Regras de negócio (132)

| ID | Regra / objetivo de aceitação | Responsável | RFs candidatas | ADRs citadas | Diagramas | Verificação proposta | Estado |
|---|---|---|---|---|---|---|---|
| RN001 | Ao adicionar um jogo à lista de desejos, o sistema deverá consultar seu preço atual. | Wishlist / Pricing | RF025, RF043–049 | — | DIA007 | Unitário + integração | P |
| RN002 | Caso o jogo esteja em promoção, o usuário deverá ser informado imediatamente. | Wishlist / Pricing | RF025, RF043–049 | — | DIA007 | Unitário + integração | P |
| RN003 | O sistema deverá apresentar o preço original, o preço atual, a porcentagem de desconto e o menor preço histórico disponível. | Wishlist / Pricing | RF025, RF043–049 | — | DIA007 | Unitário + integração | P |
| RN004 | Caso não exista histórico de preços, o sistema deverá informar sua indisponibilidade. | Wishlist / Pricing | RF025, RF043–049 | — | DIA007 | Unitário + integração | P |
| RN005 | O cadastro na lista de desejos não dependerá da existência de uma promoção. | Wishlist / Pricing | RF025, RF043–049 | — | DIA007 | Unitário + integração | P |
| RN006 | Toda nova promoção identificada deverá ser avaliada conforme as preferências dos usuários. | Monitoring / Notifications | RF052–055, RF061, RF065 | — | DIA007, DIA008, DIA010, DIA011 | Unitário + integração | P |
| RN007 | O usuário poderá receber notificações de promoções consecutivas, independentemente do intervalo entre elas. | Monitoring / Notifications | RF052–055, RF061, RF065 | — | DIA007, DIA008, DIA010, DIA011 | Unitário + integração | P |
| RN008 | O sistema deverá diferenciar uma nova promoção de uma promoção que permanece ativa. | Monitoring / Notifications | RF052–055, RF061, RF065 | — | DIA007, DIA008, DIA010, DIA011 | Unitário + integração | P |
| RN009 | Uma promoção já existente e inalterada não deverá gerar notificações a cada verificação. | Monitoring / Notifications | RF052–055, RF061, RF065 | — | DIA007, DIA008, DIA010, DIA011 | Unitário + integração | P |
| RN010 | O usuário deverá poder consultar o preço atual e o menor preço registrado antes de definir suas preferências. | Wishlist / Pricing | RF028–030, RF043, RF049 | — | DIA005, DIA007 | Unitário + integração | P |
| RN011 | O usuário poderá escolher receber alertas de qualquer desconto. | Wishlist / Pricing | RF028–030, RF043, RF049 | — | DIA005, DIA007 | Unitário + integração | P |
| RN012 | O usuário poderá estabelecer um preço máximo desejado. | Wishlist / Pricing | RF028–030, RF043, RF049 | — | DIA005, DIA007 | Unitário + integração | P |
| RN013 | No modo de preço desejado, o alerta deverá ser disparado quando o preço promocional for igual ou inferior ao valor configurado. | Wishlist / Pricing | RF028–030, RF043, RF049 | — | DIA005, DIA007 | Unitário + integração | P |
| RN014 | As preferências deverão ser individuais para cada produto monitorado. | Wishlist / Pricing | RF028–030, RF043, RF049 | — | DIA005, DIA007 | Unitário + integração | P |
| RN015 | O usuário poderá alterar suas preferências a qualquer momento. | Wishlist / Pricing | RF028–030, RF043, RF049 | — | DIA005, DIA007 | Unitário + integração | P |
| RN016 | O encerramento de uma promoção deverá ser registrado. | Pricing / Notifications | RF065, RF071, RF086–087 | — | DIA008, DIA010 | Unitário + integração | P |
| RN017 | Uma promoção iniciada após o encerramento de outra deverá ser considerada uma nova ocorrência. | Pricing / Notifications | RF065, RF071, RF086–087 | — | DIA008, DIA010 | Unitário + integração | P |
| RN018 | Promoções recorrentes poderão gerar novas notificações mesmo quando apresentarem o mesmo preço anterior. | Pricing / Notifications | RF065, RF071, RF086–087 | — | DIA008, DIA010 | Unitário + integração | P |
| RN019 | O sistema poderá sinalizar quando uma oferta possuir o mesmo valor de uma promoção anterior. | Pricing / Notifications | RF065, RF071, RF086–087 | — | DIA008, DIA010 | Unitário + integração | P |
| RN020 | Uma oferta que estabelece um novo menor preço registrado deverá receber uma indicação diferenciada. | Pricing / Notifications | RF065, RF071, RF086–087 | — | DIA008, DIA010 | Unitário + integração | P |
| RN021 | Um usuário poderá vincular múltiplas contas de uma mesma plataforma. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN022 | Cada conta externa deverá ter sua propriedade validada individualmente. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN023 | O sistema deverá importar os jogos das contas vinculadas quando os dados estiverem disponíveis. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN024 | O usuário poderá cadastrar jogos manualmente, independentemente da vinculação de contas. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN025 | O sistema deverá identificar a origem de cada jogo adquirido. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN026 | A sincronização automática não deverá apagar jogos cadastrados manualmente. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN027 | O mesmo jogo adquirido em múltiplas contas da mesma loja não deverá gerar alertas duplicados de DLCs. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN028 | DLCs registradas como adquiridas não deverão gerar notificações de compra para a respectiva loja. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN029 | O usuário poderá registrar manualmente DLCs adquiridas. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN030 | A indisponibilidade de dados sobre DLCs não deverá ser interpretada como ausência de propriedade. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN031 | O sistema poderá disponibilizar mecanismos de cadastro em lote de jogos. | Accounts / Library | RF006–010, RF034–042, RF081 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN032 | A propriedade de um jogo deverá estar associada à plataforma em que foi adquirido. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN033 | A aquisição de um jogo em uma loja não deverá representar sua aquisição em outra. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN034 | O usuário poderá monitorar um mesmo jogo em diferentes lojas. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN035 | Cada oferta deverá identificar explicitamente sua plataforma. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN036 | Os históricos de preços deverão ser separados por produto, loja, região e moeda. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN037 | O usuário poderá selecionar quais lojas deseja monitorar. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN038 | O usuário poderá optar por receber ofertas de outras lojas mesmo quando já possui o jogo em uma delas. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN039 | O monitoramento de DLCs deverá considerar a compatibilidade entre o jogo adquirido e a plataforma da DLC. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN040 | Produtos de diferentes lojas somente deverão ser relacionados ao mesmo jogo quando sua correspondência for suficientemente confiável. | Catalog / Library / Pricing | RF018–024, RF040, RF050, RF085 | ADR-012 | DIA004, DIA005, DIA006 | Unitário + integração | P |
| RN041 | Usuários interessados na mesma oferta deverão ser agrupados em uma única notificação por canal, respeitando os limites do Discord. | Notifications | RF061–071 | ADR-007 | DIA009, DIA011 | Unitário + integração + recuperação | P |
| RN042 | Somente usuários cujas preferências sejam atendidas deverão ser mencionados. | Notifications | RF061–071 | ADR-007 | DIA009, DIA011 | Unitário + integração + recuperação | P |
| RN043 | Uma oferta inalterada não deverá gerar novas notificações para usuários já notificados. | Notifications | RF061–071 | ADR-007 | DIA009, DIA010, DIA011 | Unitário + integração + recuperação | P |
| RN044 | Uma redução adicional no preço promocional poderá gerar uma nova notificação. | Notifications | RF061–071 | ADR-007 | DIA009, DIA010, DIA011 | Unitário + integração + recuperação | P |
| RN045 | Um aumento no preço promocional não deverá gerar notificações de desconto. | Notifications | RF061–071 | ADR-007 | DIA009, DIA010, DIA011 | Unitário + integração + recuperação | P |
| RN046 | A reinicialização do sistema não deverá provocar o reenvio de notificações já registradas. | Notifications | RF061–071 | ADR-007 | DIA009, DIA010, DIA011 | Unitário + integração + recuperação | P |
| RN047 | O histórico de notificações deverá permitir identificar individualmente quais usuários já foram notificados sobre determinada oferta. | Notifications | RF061–071 | ADR-007 | DIA009, DIA010, DIA011 | Unitário + integração + recuperação | P |
| RN048 | Somente informações consideradas válidas deverão atualizar o preço de um produto. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN049 | Em caso de falha externa, o último preço válido deverá ser preservado. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN050 | Valores nulos ou ausentes não deverão ser interpretados como preço zero. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN051 | Produtos com preço zero deverão ser validados antes de gerar notificações de gratuidade. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN052 | Informações inconsistentes não deverão gerar notificações promocionais. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN053 | Falhas temporárias deverão permitir novas tentativas com intervalos progressivos. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010, DIA011 | Contrato + unitário + integração | P |
| RN054 | Preços desatualizados deverão ser identificados nas consultas dos usuários. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN055 | Uma consulta inválida não deverá ser interpretada como encerramento de uma promoção. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN056 | Produtos indisponíveis deverão possuir um estado diferente de produtos gratuitos. | Pricing / Monitoring | RF043–046, RF052–060 | ADR-003, ADR-008, ADR-011 | DIA007, DIA008, DIA010 | Contrato + unitário + integração | P |
| RN057 | O usuário deverá confirmar a desvinculação de uma conta externa. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN058 | O usuário poderá escolher manter ou remover os jogos importados daquela conta. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN059 | Jogos mantidos deverão passar a ser considerados registros manuais. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN060 | Jogos provenientes de outras contas vinculadas deverão ser preservados. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN061 | Jogos cadastrados manualmente não deverão ser removidos durante a desvinculação. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN062 | A sincronização da conta deverá ser interrompida após sua desvinculação. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN063 | Credenciais, identificadores vinculados e autorizações desnecessárias deverão ser removidos ou revogados, quando aplicável. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN064 | A desvinculação não deverá remover automaticamente a lista de desejos. | Accounts / Library | RF008, RF034–042 | — | DIA002, DIA004 | Unitário + integração futura | P |
| RN065 | O monitoramento individual deverá ser suspenso quando o usuário sair de todos os servidores autorizados. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN066 | O sistema deverá preservar os dados do usuário por sete dias após sua saída. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN067 | Caso o usuário retorne dentro do período de retenção, suas configurações deverão ser restauradas. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN068 | Após sete dias sem retorno, os dados pessoais deverão ser excluídos conforme a política de retenção. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN069 | O sistema não deverá realizar consultas exclusivamente destinadas a usuários suspensos. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN070 | O usuário poderá solicitar a exclusão dos próprios dados antes do encerramento do período de retenção. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN071 | Informações compartilhadas do catálogo e histórico geral de preços deverão ser preservadas quando não estiverem associadas a dados pessoais. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN072 | O sistema deverá verificar periodicamente quais registros ultrapassaram o prazo de retenção. | Users / Guilds / Monitoring | RF005, RF082–084 | ADR-014 | DIA002, DIA005, DIA006, DIA008 | Unitário + integração + relógio controlado | P |
| RN073 | A biblioteca das contas vinculadas deverá ser sincronizada automaticamente a cada 24 horas. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN074 | O usuário poderá solicitar uma sincronização manual. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN075 | Deverá existir um intervalo mínimo de 10 minutos entre solicitações manuais de sincronização. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN076 | A sincronização deverá preservar os jogos cadastrados manualmente. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN077 | Uma falha durante a sincronização não deverá excluir registros existentes. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN078 | Contas suspensas ou desvinculadas não deverão ser sincronizadas. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN079 | O sistema deverá registrar a data e o resultado da última sincronização. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN080 | Novas DLCs relacionadas aos jogos monitorados deverão ser verificadas a cada 24 horas. | Accounts / Library / Monitoring | RF010, RF038, RF056, RF090 | ADR-009 | DIA004, DIA008 | Unitário + agendamento futuro | P |
| RN081 | Cada usuário poderá adicionar até 40 jogos à lista de desejos, independentemente do número de servidores autorizados de que participe. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | — | DIA007, DIA008 | Limites e concorrência | P |
| RN082 | A biblioteca não possuirá um limite individual fixo de jogos cadastrados. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | — | DIA007, DIA008 | Limites e concorrência | P |
| RN083 | Cada usuário poderá vincular até cinco contas por plataforma. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | — | DIA007, DIA008 | Limites e concorrência | P |
| RN084 | O sistema poderá monitorar inicialmente até 500 produtos distintos. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | ADR-008 | DIA007, DIA008 | Limites e concorrência | P |
| RN085 | DLCs monitoradas deverão ser contabilizadas no limite global. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | ADR-008 | DIA007, DIA008 | Limites e concorrência | P |
| RN086 | O cadastro manual em lote deverá aceitar até 50 jogos por operação. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | ADR-008 | DIA007, DIA008 | Limites e concorrência | P |
| RN087 | Produtos monitorados por múltiplos usuários deverão ser contabilizados uma única vez por loja e região. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | ADR-008 | DIA007, DIA008 | Limites e concorrência | P |
| RN088 | Ao atingir um limite, o sistema deverá informar o usuário sem excluir registros existentes. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | — | DIA007, DIA008 | Limites e concorrência | P |
| RN089 | Os limites deverão ser configuráveis sem exigir alterações nas regras centrais do sistema. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | — | DIA007, DIA008 | Limites e concorrência | P |
| RN090 | Somente o responsável pela aplicação poderá alterar os limites globais. | Wishlist / Accounts / Library / Monitoring | RF025, RF006, RF081, RF088 | — | DIA007, DIA008 | Limites e concorrência | P |
| RN091 | O usuário poderá selecionar o modo de monitoramento de DLCs individualmente para cada jogo. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN092 | O modo `ALL_DLCS` deverá monitorar todas as DLCs elegíveis do jogo. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN093 | O modo `SELECTED_DLCS` deverá monitorar somente as DLCs selecionadas pelo usuário. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN094 | O modo `DISABLED` deverá desativar o monitoramento automático de DLCs daquele jogo. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN095 | DLCs comprovadamente adquiridas não deverão gerar alertas de compra. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN096 | DLCs cuja propriedade seja desconhecida poderão gerar notificações com um aviso específico. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN097 | O usuário poderá registrar manualmente a propriedade de uma DLC. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN098 | Novas DLCs deverão ser incorporadas ao monitoramento quando o modo `ALL_DLCS` estiver ativo, respeitando os limites globais. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN099 | O modo `SELECTED_DLCS` não deverá incluir automaticamente novas DLCs. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN100 | O monitoramento deverá considerar a compatibilidade entre a DLC e a plataforma do jogo base. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN101 | O usuário poderá alterar o modo de monitoramento a qualquer momento. | Library / Monitoring | RF022, RF039–041, RF056, RF067 | — | DIA004, DIA008 | Unitário + integração futura | P |
| RN102 | A lista de desejos deverá ser privada por padrão. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN103 | A biblioteca de jogos deverá ser privada por padrão. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN104 | Os preços máximos desejados não deverão ser divulgados publicamente. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN105 | Notificações promocionais poderão ser publicadas no canal configurado. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN106 | Notificações públicas poderão mencionar os usuários interessados. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN107 | Consultas de informações pessoais deverão utilizar respostas privadas sempre que possível. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN108 | Administradores do servidor não deverão possuir acesso às listas privadas de outros usuários através do bot. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN109 | O usuário deverá poder solicitar a exclusão dos próprios dados. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN110 | Identificadores de contas externas não deverão ser divulgados desnecessariamente. | Users / Notifications / Library | RF004–005, RF027, RF036, RF062, RF068–070 | ADR-014 | DIA002, DIA009 | Privacidade + autorização | P |
| RN111 | O sistema deverá possuir três níveis de responsabilidade. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN112 | Usuários comuns poderão gerenciar exclusivamente seus próprios dados e preferências. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN113 | Administradores poderão configurar os recursos do bot dentro dos respectivos servidores. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN114 | Administradores não poderão modificar configurações globais da aplicação. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN115 | O desenvolvedor responsável poderá autorizar novos servidores. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN116 | O desenvolvedor responsável poderá gerenciar limites e integrações globais. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN117 | Operações administrativas deverão validar as permissões do solicitante. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN118 | A instalação do bot em um servidor não deverá representar automaticamente sua autorização de funcionamento. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN119 | Operações administrativas relevantes deverão ser registradas para auditoria. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN120 | Nenhum nível de permissão deverá conceder acesso indiscriminado a dados privados através dos comandos do bot. | Guilds / Users | RF012–017, RF089 | ADR-014 | DIA002, DIA004, DIA009 | Autorização + auditoria | P |
| RN121 | Cada usuário poderá monitorar até 80 DLCs, independentemente do servidor. | Library / Monitoring | RF033, RF056, RF088 | — | DIA004, DIA008 | Limites e concorrência futura | P |
| RN122 | Uma mesma DLC não deverá ser contabilizada repetidamente para o mesmo usuário e produto comercial. | Library / Monitoring | RF033, RF056, RF088 | — | DIA004, DIA008 | Limites e concorrência futura | P |
| RN123 | A inclusão e a ativação de monitoramentos de DLCs deverão respeitar os limites individuais e globais. | Library / Monitoring | RF033, RF056, RF088 | — | DIA004, DIA008 | Limites e concorrência futura | P |
| RN124 | O catálogo interno deverá ser alimentado sob demanda. | Catalog | RF018–021 | — | DIA004, DIA006 | Integração + contagem de consultas | R |
| RN125 | O sistema não deverá importar integralmente o catálogo das lojas sem necessidade. | Catalog | RF018–021 | — | DIA004, DIA006 | Integração + contagem de consultas | R |
| RN126 | O histórico de preços observado deverá ser preservado por tempo indeterminado. | Pricing / Monitoring | RF047–049, RF052–055 | — | DIA006, DIA008, DIA010 | Histórico, retomada e concorrência | R |
| RN127 | O histórico deverá registrar alterações relevantes, evitando registros redundantes. | Pricing / Monitoring | RF047–049, RF052–055 | — | DIA006, DIA008, DIA010 | Histórico, retomada e concorrência | R |
| RN128 | O monitoramento deverá ser interrompido quando não houver usuários interessados no produto. | Pricing / Monitoring | RF047–049, RF052–055 | — | DIA006, DIA008, DIA010 | Histórico, retomada e concorrência | R |
| RN129 | A interrupção do monitoramento deverá preservar o histórico existente. | Pricing / Monitoring | RF047–049, RF052–055 | — | DIA006, DIA008, DIA010 | Histórico, retomada e concorrência | R |
| RN130 | O monitoramento deverá ser retomado quando houver novo interesse no produto. | Pricing / Monitoring | RF047–049, RF052–055 | — | DIA006, DIA008, DIA010 | Histórico, retomada e concorrência | R |
| RN131 | Lacunas no histórico não deverão ser interpretadas como ausência de alterações de preço. | Pricing / Monitoring | RF047–049, RF052–055 | — | DIA006, DIA008, DIA010 | Histórico, retomada e concorrência | R |
| RN132 | Ao retomar o monitoramento, o sistema deverá realizar uma nova consulta de preço. | Pricing / Monitoring | RF047–049, RF052–055 | — | DIA006, DIA008, DIA010 | Histórico, retomada e concorrência | R |

## 6. Casos críticos para a primeira implementação

| Objetivo | Referências | Verificação esperada (não executada) |
|---|---|---|
| Identidade global | RF001–002, RN065–072 | Mesmo Discord ID em dois servidores não cria segundo usuário; saída de um servidor não suspende se outro permanece autorizado. |
| Limite de wishlist | RN081, RF088 | 40 jogos por usuário; rejeitar o 41º sem apagar dados, inclusive sob concorrência e em servidores diferentes. Confirmar contagem de produtos multiloja e pausados antes de codificar. |
| Limite de DLC | RN121–123 | 80 DLCs por usuário, independentemente do servidor; impedir ultrapassagem concorrente; fase futura. |
| Capacidade global | RN084–090 | 500 produtos distintos monitorados globalmente; compartilhar consulta; respeitar região e moeda; rejeitar excesso. |
| Promoção imediata | RF025, RN001–005 | Consultar ao adicionar e informar oferta válida, sem condicionar cadastro à promoção. |
| Preço-alvo | RF029, RN010–015 | ANY_DISCOUNT e TARGET_PRICE; igualdade elegível; não impor filtro percentual. |
| Duplicidade | RF065, RF069, RN041–047 | Agrupar interessados e persistir destinatários; sem repetição de oferta inalterada; avaliar redução e nova ocorrência. Simular reinício e envio de resultado ambíguo. |
| Falha externa | RN048–056 | Preservar preço válido, não inferir gratuidade nem encerramento por erro. |
| Retenção | RF082–084, RN065–072 | Suspender após saída de todos os servidores; restaurar antes de sete dias; expurgar dados pessoais após prazo ou solicitação; preservar histórico comercial. |
| Histórico e retomada | RN124–132 (revisar IDs) | Parar consultas sem interesse; manter histórico; consultar na retomada sem inferir preços no intervalo não observado. |
| Persistência | RNF026–031, RNF044 | Migrations no schema app; roles separadas; testes isolados, sem alterar produção. |

## 7. Registro de evidências (modelo)

| ID | Issue real | Caso de uso/componente | Arquivo e teste real | Commit / execução | Resultado | Data |
|---|---|---|---|---|---|---|
| RFxxx | A preencher | A preencher | A preencher | A preencher | Não avaliado | — |

## 8. Pendências de revisão

- Confirmar a redação e numeração das RN124–132 e conferir RN121–123 com o original.
- Revisar os vínculos candidatos e separar requisitos efetivamente obrigatórios no MVP dos complementares; confirmar o roadmap por requisito.
- Verificar caminho do SQL no GitHub, referências relativas e renderização Mermaid.
- Confirmar backup externo protegido e estratégia de restauração; validar hospedagem gratuita, limites das fontes, ARM64/AMD64 e metas de desempenho.
- Não confundir cobertura documental com cobertura automatizada. Nenhuma migration, alteração no banco, commit ou push foi realizada nesta etapa.
