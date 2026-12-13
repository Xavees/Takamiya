# Takamiya — Diagramas do sistema

**Etapa:** 01.12.8 · **Referência:** 12/12/2026 · **Escopo principal:** MVP v0.3.0

Documento consolidado de projeto, não engenharia reversa de funcionalidades existentes. A infraestrutura foi validada; classes, portas e fluxos abaixo são propostas de implementação. Os nomes em inglês seguem a convenção do código. Os diagramas usam Mermaid para visualização no GitHub; casos de uso, C4 e implantação são representados por flowcharts equivalentes, não por notação UML/C4 estrita.

## Índice

| ID     | Diagrama                                      | Escopo                         |
| ------ | --------------------------------------------- | ------------------------------ |
| DIA001 | [Contexto](#dia001--contexto)                 | Sistema e externos             |
| DIA002 | [Casos de uso](#dia002--casos-de-uso)         | MVP e extensão futura          |
| DIA003 | [Containers](#dia003--containers)             | C4 nível 2                     |
| DIA004 | [Componentes](#dia004--componentes)           | Módulos e dependências         |
| DIA005 | [Classes](#dia005--classes)                   | Domínio, portas e casos de uso |
| DIA006 | [DER](#dia006--der)                           | 12 tabelas do SQL              |
| DIA007 | [Adicionar desejo](#dia007--adicionar-desejo) | Sequência                      |
| DIA008 | [Monitoramento](#dia008--monitoramento)       | Atividades                     |
| DIA009 | [Notificações](#dia009--notificações)         | Sequência                      |
| DIA010 | [Promoções](#dia010--promoções)               | Estados                        |
| DIA011 | [Notificação](#dia011--notificação)           | Estados                        |
| DIA012 | [Implantação](#dia012--implantação)           | Infraestrutura                 |

## Convenções

- Linhas tracejadas indicam dependências ou expansão futura conforme legenda local.
- Limites: 40 produtos comerciais de jogos e 80 de DLC em cotas independentes **por usuário**, inclusive pausados e sem multiplicação por guild; 500 produtos comerciais distintos ativos globalmente, incluindo DLCs, contados uma vez entre regiões/moedas. A biblioteca não tem limite individual fixo.
- Valores monetários: centavos inteiros, BRL no MVP. Identidade comercial: loja + tipo de identificador externo + identificador externo.
- RN121–RN132 seguem a redação consolidada confirmada pelo responsável em 13/12/2026.
- Não se presume acesso a APIs privadas, entrega exatamente uma vez ou disponibilidade de hospedagem gratuita.

## DIA001 — Contexto

```mermaid
flowchart LR
    U[Jogador] -->|Comandos e preferências| D[Discord]
    A[Administrador da guild] -->|Configuração local| D
    O[Responsável pelo Takamiya] -->|Configuração global| T[Takamiya]
    D <-->|Interações e notificações| T
    T -->|Consulta de catálogo e preços BR| S[Steam]
    S -->|Dados disponíveis| T
    T -. Integração futura .-> E[Epic Games]
```

O PostgreSQL é interno ao sistema, portanto aparece no nível de containers. A Steam é a primeira integração; outras lojas dependem de viabilidade. RF001–RF002, RF012–RF021, RF043–RF046, RF061–RF064; ADR-003 e ADR-012.

## DIA002 — Casos de uso

```mermaid
flowchart LR
    U[Usuário]
    A[Administrador]
    O[Responsável]
    subgraph T[Takamiya]
        P([Consultar perfil e preferências])
        J([Buscar jogo e consultar preço])
        W([Gerenciar desejos])
        N([Configurar notificações])
        X([Solicitar exclusão de dados])
        C([Configurar canal])
        G([Autorizar ou revogar guild])
        L([Gerenciar limites globais])
        B([Vincular contas e biblioteca])
        DLC([Monitorar DLCs])
        F([Descobrir novidades])
    end
    U --> P & J & W & N & X
    A --> C
    O --> G & L
    U -. Futuro .-> B & DLC & F
```

O administrador também pode usar casos de uso pessoais como usuário. O responsável só administra uma guild quando possuir as permissões pertinentes. Perfil e preferências têm entregas graduais; listas e preços-alvo privados. Menções públicas somente conforme autorização/preferências. RF005, RF012–RF017, RF025–RF033, RF068, RF082–RF089; RN102–RN120.

## DIA003 — Containers

```mermaid
flowchart LR
    D[Discord API / Gateway]
    S[Steam - fontes a validar]
    subgraph T[Takamiya]
        B[Aplicação Node.js 24 / NestJS Standalone / Discord.js planejado]
        P[(PostgreSQL 18)]
        B -->|TypeORM / role runtime| P
    end
    D <-->|Gateway e REST HTTPS| B
    B <-->|HTTPS| S
```

Um único processo de aplicação inicialmente, sem servidor HTTP, Redis, broker ou microserviços. Scheduler interno no mesmo processo. Migrações são operações explícitas com role separada, não um serviço de execução permanente. ADR-001, ADR-004–ADR-010.

## DIA004 — Componentes

```mermaid
flowchart TD
    D[Discord adapter] --> U[Users]
    D --> G[Guilds]
    D --> C[Catalog]
    D --> W[Wishlist]
    D --> P[Pricing]
    D --> N[Notifications]
    W --> U & C & P
    M[Monitoring / Scheduler] --> W & P & N
    N --> U & G & W
    P --> C
    C --> SP[Store provider port]
    P --> SP
    SP -. implemented by .-> S[Steam adapter]
    U & G & C & W & P & N --> R[Repository ports]
    R -. implemented by .-> ORM[TypeORM adapters]
    D -. Futuro .-> A[Accounts] & L[Library] & F[Discover]
    L -. Futuro .-> A & C
```

As setas sólidas indicam chamadas ou uso de contratos previstos, não imports de classes concretas. O adaptador Discord chama casos de uso; o envio de mensagens passa por porta de saída própria, implementada pelo adaptador Discord. Domínio independente de NestJS, TypeORM e Discord.js. Evitar ciclos de dependência: módulos oferecem contratos estreitos e o orquestrador coordena. A divisão acima é proposta, não API pública congelada. ADR-001–ADR-005, ADR-007–ADR-009.

## DIA005 — Classes

### Visão de domínio do MVP

```mermaid
classDiagram
    class User {
        +UUID id
        +string discordId
        +UserStatus status
        +boolean notificationsEnabled
        +Date suspendedAt
        +Date purgeAt
        +Date createdAt
        +Date updatedAt
        +suspend(now) void
        +restore(now) void
        +isPurgeDue(now) boolean
    }
    class Guild {
        +UUID id
        +string discordId
        +boolean isAuthorized
        +string notificationChannelId
        +Date createdAt
        +Date updatedAt
        +authorize() void
        +revoke() void
        +configureChannel(channelId) void
    }
    class GuildMembership {
        +UUID userId
        +UUID guildId
        +Date joinedAt
        +Date leftAt
        +leave(now) void
        +rejoin(now) void
        +isActive() boolean
    }
    class Store {
        +UUID id
        +string code
        +string name
        +boolean isEnabled
    }
    class Game {
        +UUID id
        +string name
        +string imageUrl
        +Date createdAt
        +Date updatedAt
    }
    class StoreProduct {
        +UUID id
        +UUID storeId
        +UUID gameId
        +string externalIdType
        +string externalId
        +string name
        +ProductType productType
        +string storeUrl
        +string imageUrl
        +Date createdAt
        +Date updatedAt
    }
    class WishlistItem {
        +UUID id
        +UUID userId
        +UUID storeProductId
        +AlertMode alertMode
        +integer targetPrice
        +string currency
        +boolean isPaused
        +Date createdAt
        +Date updatedAt
        +changePreference(mode, target) void
        +pause() void
        +resume() void
        +matches(price) boolean
    }
    class CurrentPrice {
        +UUID id
        +UUID storeProductId
        +string region
        +string currency
        +integer originalPrice
        +integer currentPrice
        +AvailabilityStatus availabilityStatus
        +Date lastCheckedAt
        +Date lastSuccessfulCheckAt
        +Date monitoringStoppedAt
        +Date updatedAt
        +hasDiscount() boolean
        +applyValidObservation(observation) void
        +stopMonitoring(now) void
    }
    class PriceSnapshot {
        +UUID id
        +UUID storeProductId
        +string region
        +string currency
        +integer originalPrice
        +integer currentPrice
        +AvailabilityStatus availabilityStatus
        +Date observedAt
    }
    class Promotion {
        +UUID id
        +UUID storeProductId
        +string region
        +string currency
        +integer initialPrice
        +integer lowestPrice
        +Date startedAt
        +Date endedAt
        +ClosureReason closureReason
        +Date expectedEndAt
        +Date createdAt
        +isOpen() boolean
        +registerLowerPrice(price) void
        +close(reason, now) void
    }
    class Notification {
        +UUID id
        +UUID promotionId
        +UUID guildId
        +string channelId
        +NotificationType type
        +NotificationStatus status
        +integer priceAtNotification
        +integer attempts
        +Date nextAttemptAt
        +string discordMessageId
        +string lastError
        +Date createdAt
        +Date sentAt
        +markSent(messageId, now) void
        +scheduleRetry(nextAt) void
        +markFailed() void
        +cancel() void
    }
    class NotificationRecipient {
        +UUID notificationId
        +UUID userId
    }
    User "1" -- "0..*" GuildMembership
    Guild "1" -- "0..*" GuildMembership
    User "1" -- "0..*" WishlistItem
    Store "1" -- "0..*" StoreProduct
    Game "0..1" -- "0..*" StoreProduct
    StoreProduct "1" -- "0..*" WishlistItem
    StoreProduct "1" -- "0..*" CurrentPrice
    StoreProduct "1" -- "0..*" PriceSnapshot
    StoreProduct "1" -- "0..*" Promotion
    Promotion "1" -- "0..*" Notification
    Guild "1" -- "0..*" Notification
    Notification "1" -- "0..*" NotificationRecipient
    User "1" -- "0..*" NotificationRecipient
```

Os atributos correspondem aos campos persistidos, com nomenclatura camelCase; não obrigam mapeamento 1:1 de domínio para ORM. Campos opcionais são identificados no DER e no dicionário de dados. UUID e integer são tipos conceituais; a implementação TS poderá usar string e number com validação de inteiros. Métodos são propostas, não código existente. As multiplicidades representam a persistência: por mercado existe no máximo um CurrentPrice e uma promoção aberta; uma notificação elegível precisa de pelo menos um destinatário no envio. A associação Game é obrigatória para produtos GAME. Uma entidade não pode garantir sozinha limites globais, concorrência ou autorização.

### Portas e casos de uso (visão complementar do mesmo DIA005)

```mermaid
classDiagram
    class AddGameToWishlistUseCase {
        +execute(input) Result
    }
    class MonitorPricesUseCase {
        +execute() Result
    }
    class DispatchNotificationsUseCase {
        +execute() Result
    }
    class ReconcileMembershipsUseCase {
        +execute() Result
    }
    class PurgeExpiredUsersUseCase {
        +execute() Result
    }
    class WishlistRepository {
        <<interface>>
        +findByUserAndProduct(userId, productId)
        +countByUser(userId)
        +save(item)
    }
    class CatalogRepository {
        <<interface>>
        +findByExternalIdentity(key)
        +save(product)
    }
    class StoreProvider {
        <<interface>>
        +search(query)
        +fetchPrice(product, market)
    }
    class PriceRepository {
        <<interface>>
        +findCurrent(product, market)
        +saveCurrent(price)
        +appendSnapshot(snapshot)
    }
    class PromotionRepository {
        <<interface>>
        +findOpen(product, market)
        +save(promotion)
    }
    class NotificationRepository {
        <<interface>>
        +saveWithRecipients(notification, recipients)
        +findDue()
        +findDeliveryHistory(criteria)
        +save(notification)
    }
    class NotificationSender {
        <<interface>>
        +send(message) DeliveryResult
    }
    class UserRepository {
        <<interface>>
        +findByDiscordId(id)
        +findExpired(now)
        +save(user)
        +delete(id)
    }
    class GuildRepository {
        <<interface>>
        +findAuthorized()
        +findMemberships(userId)
    }
    class SteamProvider
    class DiscordNotificationSender
    class TypeOrmWishlistRepository
    AddGameToWishlistUseCase ..> WishlistRepository
    AddGameToWishlistUseCase ..> CatalogRepository
    AddGameToWishlistUseCase ..> StoreProvider
    AddGameToWishlistUseCase ..> UserRepository
    AddGameToWishlistUseCase ..> GuildRepository
    MonitorPricesUseCase ..> StoreProvider
    MonitorPricesUseCase ..> PriceRepository
    MonitorPricesUseCase ..> PromotionRepository
    MonitorPricesUseCase ..> WishlistRepository
    MonitorPricesUseCase ..> NotificationRepository
    DispatchNotificationsUseCase ..> NotificationRepository
    DispatchNotificationsUseCase ..> NotificationSender
    DispatchNotificationsUseCase ..> UserRepository
    DispatchNotificationsUseCase ..> GuildRepository
    DispatchNotificationsUseCase ..> WishlistRepository
    ReconcileMembershipsUseCase ..> GuildRepository
    ReconcileMembershipsUseCase ..> UserRepository
    PurgeExpiredUsersUseCase ..> UserRepository
    StoreProvider <|.. SteamProvider
    NotificationSender <|.. DiscordNotificationSender
    WishlistRepository <|.. TypeOrmWishlistRepository
```

Portas ilustrativas, não lista exaustiva. Transações, locks, capacidade e relógio deverão ter contratos adequados durante implementação; não inserir dependência de ORM no domínio. Accounts, Library e Discover serão detalhados em versões posteriores; propriedade OWNED/NOT_OWNED/UNKNOWN e modos ALL_DLCS/SELECTED_DLCS/DISABLED permanecem previstos. RF025–RF031, RF043–RF071, RF082–RF088; ADR-002–ADR-008.

## DIA006 — DER

O DER representa a referência de modelagem [takamiya-schema-mvp.sql](../database/takamiya-schema-mvp.sql), anteriormente mencionada como `takamiya-scheme.sql`. PK/FK/UK individuais são indicadas; unicidades compostas estão na tabela após o diagrama. `nullable` indica ausência permitida. Os tipos são abreviados para compatibilidade Mermaid; tamanhos, defaults, CHECK e índices permanecem no SQL e em `database-model.md`.

```mermaid
erDiagram
    users {
        UUID id PK
        VARCHAR discord_id UK
        VARCHAR status
        BOOLEAN notifications_enabled
        TIMESTAMPTZ suspended_at "nullable"
        TIMESTAMPTZ purge_at "nullable"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
    guilds {
        UUID id PK
        VARCHAR discord_id UK
        BOOLEAN is_authorized
        VARCHAR notification_channel_id "nullable"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
    guild_memberships {
        UUID user_id PK, FK
        UUID guild_id PK, FK
        TIMESTAMPTZ joined_at
        TIMESTAMPTZ left_at "nullable"
    }
    stores {
        UUID id PK
        VARCHAR code UK
        VARCHAR name
        BOOLEAN is_enabled
    }
    games {
        UUID id PK
        VARCHAR name
        TEXT image_url "nullable"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
    store_products {
        UUID id PK
        UUID store_id FK
        UUID game_id FK "nullable; obrigatório para GAME"
        VARCHAR external_id_type
        VARCHAR external_id
        VARCHAR name
        VARCHAR product_type
        TEXT store_url
        TEXT image_url "nullable"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
    wishlist_items {
        UUID id PK
        UUID user_id FK
        UUID store_product_id FK
        VARCHAR alert_mode
        INTEGER target_price "nullable"
        CHAR currency
        BOOLEAN is_paused
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }
    current_prices {
        UUID id PK
        UUID store_product_id FK
        CHAR region
        CHAR currency
        INTEGER original_price "nullable"
        INTEGER current_price "nullable"
        VARCHAR availability_status
        TIMESTAMPTZ last_checked_at "nullable"
        TIMESTAMPTZ last_successful_check_at "nullable"
        TIMESTAMPTZ monitoring_stopped_at "nullable"
        TIMESTAMPTZ updated_at
    }
    price_snapshots {
        UUID id PK
        UUID store_product_id FK
        CHAR region
        CHAR currency
        INTEGER original_price "nullable"
        INTEGER current_price "nullable"
        VARCHAR availability_status
        TIMESTAMPTZ observed_at
    }
    promotions {
        UUID id PK
        UUID store_product_id FK
        CHAR region
        CHAR currency
        INTEGER initial_price
        INTEGER lowest_price
        TIMESTAMPTZ started_at
        TIMESTAMPTZ ended_at "nullable"
        VARCHAR closure_reason "nullable"
        TIMESTAMPTZ expected_end_at "nullable"
        TIMESTAMPTZ created_at
    }
    notifications {
        UUID id PK
        UUID promotion_id FK
        UUID guild_id FK
        VARCHAR channel_id
        VARCHAR type
        VARCHAR status
        INTEGER price_at_notification
        SMALLINT attempts
        TIMESTAMPTZ next_attempt_at "nullable"
        VARCHAR discord_message_id "nullable"
        TEXT last_error "nullable"
        TIMESTAMPTZ created_at
        TIMESTAMPTZ sent_at "nullable"
    }
    notification_recipients {
        UUID notification_id PK, FK
        UUID user_id PK, FK
    }
    users ||--o{ guild_memberships : participa
    guilds ||--o{ guild_memberships : possui
    users ||..o{ wishlist_items : deseja
    stores ||..o{ store_products : oferece
    games o|..o{ store_products : representa
    store_products ||..o{ wishlist_items : integra
    store_products ||..o{ current_prices : possui
    store_products ||..o{ price_snapshots : registra
    store_products ||..o{ promotions : recebe
    promotions ||..o{ notifications : origina
    guilds ||..o{ notifications : recebe
    notifications ||--o{ notification_recipients : inclui
    users ||--o{ notification_recipients : recebe
```

| Tabela         | Unicidade adicional                                                |
| -------------- | ------------------------------------------------------------------ |
| store_products | store_id, external_id_type, external_id                            |
| wishlist_items | user_id, store_product_id                                          |
| current_prices | store_product_id, region, currency                                 |
| promotions     | store_product_id, region, currency somente quando ended_at IS NULL |

São 12 tabelas, 13 FKs, duas PKs compostas e 10 índices adicionais. Relações identificadoras (FK integrante da PK) têm linha sólida; demais, tracejada. CASCADE para associações de guild, desejos por usuário e destinatários por usuário/notificação; demais FKs RESTRICT. Não há tabela de biblioteca/DLCs dedicada no MVP. O SQL não garante sozinho deduplicação semântica ou consentimento de menções. ADR-006, ADR-011, ADR-012, ADR-016–ADR-018.

## DIA007 — Adicionar desejo

```mermaid
sequenceDiagram
    actor U as Usuário
    participant D as Discord adapter
    participant W as Wishlist use case
    participant C as Catalog/Pricing
    participant P as PostgreSQL
    U->>D: /desejos adicionar
    D-->>U: Confirmar interação privada
    D->>W: Usuário e produto selecionado
    W->>P: Validar usuário e guild autorizada
    W->>C: Confirmar identidade comercial e consultar preço
    C-->>W: Identidade e preço ou indisponibilidade
    alt Identidade não confirmada
        W-->>D: Bloquear inclusão com motivo compreensível
    else Identidade confirmada
        W->>P: Transação: revalidar cotas, capacidade e unicidade
        alt Limite ou duplicidade
            P-->>W: Recusar sem excluir registros
        else Inclusão permitida
            W->>P: Persistir desejo e dados válidos; commit
            alt Preço indisponível
                W-->>D: Informar ausência temporária; consultar nos ciclos seguintes
            else Preço conhecido
                W-->>D: Apresentar preço e promoção elegível
            end
        end
    end
    D-->>U: Resposta privada
```

PD01–PD03 e PD07 aprovadas: produtos de lojas diferentes ocupam posições distintas; cotas de jogos/DLC são independentes. Pausados mantêm cotas individuais; ativos consomem capacidade global uma vez por produto entre mercados. Não manter lock durante HTTP. Identidade não confirmada bloqueia; preço indisponível não bloqueia identidade válida nem vale zero. RN081, RN123, RN145–RN150; RF025.

## DIA008 — Monitoramento

```mermaid
flowchart TD
    A([Ciclo a cada 60 min]) --> B{Outro ciclo ativo?}
    B -->|Sim| Z([Não sobrepor])
    B -->|Não| C[Obter produtos e mercados com interesse ativo]
    C --> D[Interromper sem interessados ativos e liberar capacidade global]
    D --> E{Próximo produto?}
    E -->|Não| F([Registrar duração e resultado; liberar ciclo])
    E -->|Sim| G[Consultar fonte respeitando orçamento do mercado]
    G --> H{Observação válida?}
    H -->|Não| I[Preservar último dado válido; registrar falha e retry limitado]
    I --> E
    H -->|Sim| J[Transação: atualizar preço e snapshot se mudou ou retomou]
    J --> K{Promoção observada?}
    K -->|Não, fim confirmado| L[Fechar promoção aberta se aplicável]
    L --> E
    K -->|Sim| M[Identificar ocorrência nova ou redução elegível]
    K -->|Estado inconclusivo| E
    M --> N[Selecionar destinatários ativos e consentimento para menções]
    N --> O[Persistir notificações sem duplicar]
    O --> E
```

A ausência de preço ou indisponibilidade não comprova fim de desconto. Limitar consultas concorrentes e compartilhar por mercado. Não inventar preços durante lacunas; primeira observação após retomada gera snapshot mesmo se igual. A capacidade 500 é por produto ativo, não mercado; sua viabilidade técnica exige testes. Reativação valida capacidade disponível sob concorrência; histórico permanece. RN145–RN148, RNF084. RF052–RF060; RN048–RN056 e diretrizes posteriores de histórico.

## DIA009 — Notificações

```mermaid
sequenceDiagram
    participant M as Monitoring
    participant R as Notification repository
    participant P as PostgreSQL
    participant W as Dispatch use case
    participant D as Discord sender
    M->>R: Oferta e destinatários elegíveis por guild/canal
    R->>P: Transação: deduplicar e persistir PENDING com recipients
    W->>R: Buscar pendentes vencidas
    W->>P: Reserva transacional e revalidação de elegibilidade e consentimento
    alt Sem destinatários ou destino inválido definitivo
        W->>R: CANCELLED ou FAILED conforme motivo
    else Envio elegível
        W->>D: Embed e allowed mentions explícitas
        alt Discord confirma envio
            D-->>W: Message ID
            W->>R: Registrar SENT e sent_at
        else Falha temporária confirmada
            W->>R: Incrementar tentativas limitadas e reagendar se permitido
        else Falha definitiva
            W->>R: Registrar FAILED sem dados sensíveis
        else Resultado ambíguo
            W->>R: Registrar inconclusivo; reconciliar antes de reenviar quando possível
        end
    end
```

Reserva transacional é decisão aprovada em PD05 para evitar processamento concorrente; o schema ainda não tem estado PROCESSING ou lease dedicado. Não manter transação aberta durante envio externo sem decisão explícita. Falha entre envio e confirmação persistida pode gerar ambiguidade: a política aprovada limita tentativas, reconcilia quando possível e não permite reenvio indiscriminado; mecanismo físico e parâmetros ainda precisam de testes, sem garantia absoluta exactly-once. Deduplicar por usuário, guild, ocorrência e preço; agrupar por canal, revalidar antes de enviar, respeitar consentimento explícito vigente e permissões. Consentimento é revogável e independente de notifications_enabled, conforme PD04; RN133–RN140 e RF091–RF092. RF061–RF071; RN041–RN047, RN102–RN120; ADR-007.

## DIA010 — Promoções

```mermaid
stateDiagram-v2
    [*] --> SemObservacao
    SemObservacao --> Aberta: desconto válido observado
    Aberta --> Aberta: mesmo preço ou aumento / sem novo alerta
    Aberta --> Aberta: redução elegível / avaliar alerta
    Aberta --> Aberta: falha ou dado inconclusivo / preservar
    Aberta --> Encerrada: fim confirmado / DISCOUNT_ENDED
    Aberta --> Interrompida: sem interessados / MONITORING_STOPPED
    Encerrada --> SemObservacao: continuar observando produto
    Interrompida --> SemObservacao: novo interesse e nova consulta
```

Estados conceituais de acompanhamento, não enum armazenado. Nova abertura cria nova ocorrência (não reabre linha fechada); após lacuna não afirmar que desconto terminou e voltou. Redução de preço deve obedecer política de deduplicação e menor preço observado; caso de queda após aumento exige teste específico. RN006–RN009, RN016–RN020, RN043–RN055; ADR-018.

## DIA011 — Notificação

```mermaid
stateDiagram-v2
    [*] --> PENDING: persistir com destinatários
    PENDING --> PENDING: falha temporária confirmada / reagendar
    PENDING --> SENT: confirmação e message ID
    PENDING --> FAILED: falha definitiva ou tentativas esgotadas
    PENDING --> CANCELLED: perdeu elegibilidade
    SENT --> [*]
    FAILED --> [*]
    CANCELLED --> [*]
```

Os quatro estados correspondem exatamente ao CHECK do SQL. O diagrama não cria transição de reenvio automático a partir de SENT ou FAILED. PD05 define reserva transacional, tentativas limitadas e reconciliação de resultados ambíguos antes de reenviar quando possível. Número máximo, backoff e representação física ainda precisam de configuração validada. O diagrama não adiciona estado ao DDL. RN041–RN047, RN053; ADR-007.

## DIA012 — Implantação

```mermaid
flowchart TB
    subgraph Dev[Desenvolvimento - Docker Compose]
        DC[VS Code / DevContainer]
        APP[app - Node.js]
        DB[(db - takamiya_dev)]
        V[(Volume dev)]
        DC --> APP
        APP -->|runtime dev| DB
        DB --- V
        TEST[Runner de testes]
        DT[(db-test - takamiya_test)]
        TMP[(tmpfs)]
        TEST -->|runtime test| DT
        DT --- TMP
    end
    subgraph CI[GitHub Actions - ambiente isolado]
        RUN[Node 24 / npm ci / checks e build]
        PG[(PostgreSQL 18 temporário)]
        RUN --> PG
    end
    subgraph Prod[Produção planejada - host a validar]
        BOT[Container app não root]
        PD[(PostgreSQL 18 - takamiya)]
        PV[(Volume persistente)]
        MIG[Execução explícita de migrations]
        BOT -->|role runtime| PD
        MIG -->|role migrator| PD
        PD --- PV
    end
    BOT <-->|HTTPS e Gateway| DIS[Discord]
    BOT -->|HTTPS| STEAM[Steam]
    RUN -. Valida código; não faz deploy .-> Prod
```

O PostgreSQL não publica porta no host por padrão. Dev e teste têm serviços e credenciais distintos; podem compartilhar rede de desenvolvimento, portanto não presumir isolamento de rede absoluto. CI não executa deploy. Produção ainda não implantada; backup/restauração, TLS externo, compatibilidade ARM64/AMD64 e capacidade devem ser verificados. A05 (digests) adiada até primeira release. RNF021–RNF031, RNF062–RNF064, RNF071–RNF083; ADR-006, ADR-010, ADR-013, ADR-017.

## Revisão e rastreabilidade

- [Requisitos funcionais](../requirements/functional-requirements.md)
- [Requisitos não funcionais](../requirements/non-functional-requirements.md)
- [Regras de negócio](../requirements/business-rules.md)
- [Decisões arquiteturais](../adr/architecture-decisions.md)
- [Modelagem do banco](../database/database-model.md)

O SQL de referência está versionado em [takamiya-schema-mvp.sql](../database/takamiya-schema-mvp.sql); não constitui uma migration nem estrutura já aplicada. A [matriz de rastreabilidade](../requirements/traceability-matrix.md) está documentada. PD01–PD07 estão [resolvidas e aprovadas](../requirements/business-rules.md#pd01-pd07). As [adequações físicas futuras](../database/database-model.md#adequações-físicas-futuras--não-implementadas) registram os trabalhos técnicos sem apresentá-los como implementados. São 12 diagramas identificados, com duas visões complementares no DIA005; não representam classes implementadas. Nenhum SQL ou migration foi executado nesta revisão.

## Retenção e privacidade nos fluxos

PD06 aprovada: logs 30 dias, notificações 90 dias; preservar deduplicação enquanto necessária com privacidade; histórico de preços indeterminado; dados pessoais por sete dias após saída de todos os servidores autorizados ou exclusão mediante solicitação. A retenção operacional nunca impede exclusão pessoal. O DER e as classes mostram a referência física existente, sem campos futuros de consentimento, lease ou reconciliação.
