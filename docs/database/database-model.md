# Takamiya — Modelagem do banco de dados

**Etapa:** 01.12.6 | **Escopo:** MVP v0.3.0 | **SGBD:** PostgreSQL 18  
**Estado:** modelo planejado; não representa tabelas já implantadas.  
**Base:** `takamiya-schema-mvp.sql`, referência de 10/12/2026.

## 1. Objetivo e princípios

Persistir identidades Discord, servidores autorizados, catálogo sob demanda, desejos individuais, preços observados, ocorrências promocionais e entregas de alertas. O modelo separa identidade conceitual do jogo, produto comercial e mercado (região/moeda). A aquisição em uma loja não implica propriedade em outra; a biblioteca será implementada posteriormente.

## 2. Modelo conceitual

```mermaid
erDiagram
    USER ||--o{ MEMBERSHIP : participa
    GUILD ||--o{ MEMBERSHIP : recebe
    USER ||--o{ WISHLIST_ITEM : deseja
    STORE ||--o{ STORE_PRODUCT : oferece
    GAME o|--o{ STORE_PRODUCT : identifica
    STORE_PRODUCT ||--o{ WISHLIST_ITEM : interessa
    STORE_PRODUCT ||--o{ CURRENT_PRICE : possui
    STORE_PRODUCT ||--o{ PRICE_SNAPSHOT : registra
    STORE_PRODUCT ||--o{ PROMOTION : apresenta
    PROMOTION ||--o{ NOTIFICATION : origina
    GUILD ||--o{ NOTIFICATION : recebe
    NOTIFICATION ||--o{ RECIPIENT : inclui
    USER ||--o{ RECIPIENT : recebe
```

Um usuário pode participar de vários servidores; cada associação conserva entrada e saída. A lista pertence ao usuário, não ao servidor. Um produto pertence a uma loja e pode estar associado a um jogo conceitual; para produtos GAME a associação é obrigatória. Preços e promoções são separados por produto e mercado. Cada mensagem possui destinatários individuais, permitindo agrupamento sem perder rastreabilidade.

## 3. Modelo lógico

PK = chave primária; FK = chave estrangeira; UQ = unicidade; ? = opcional. Os nomes abaixo correspondem ao SQL de referência.

| Relação                 | Atributos e chaves                                                                                                                                                                                                          |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| users                   | id PK; discord_id UQ; status; notifications_enabled; suspended_at?; purge_at?; created_at; updated_at                                                                                                                       |
| guilds                  | id PK; discord_id UQ; is_authorized; notification_channel_id?; created_at; updated_at                                                                                                                                       |
| guild_memberships       | user_id PK/FK; guild_id PK/FK; joined_at; left_at?                                                                                                                                                                          |
| stores                  | id PK; code UQ; name; is_enabled                                                                                                                                                                                            |
| games                   | id PK; name; image_url?; created_at; updated_at                                                                                                                                                                             |
| store_products          | id PK; store_id FK; game_id FK?; external_id_type; external_id; name; product_type; store_url; image_url?; created_at; updated_at; UQ(store_id, external_id_type, external_id)                                              |
| wishlist_items          | id PK; user_id FK; store_product_id FK; alert_mode; target_price?; currency; is_paused; created_at; updated_at; UQ(user_id, store_product_id)                                                                               |
| current_prices          | id PK; store_product_id FK; region; currency; original_price?; current_price?; availability_status; last_checked_at?; last_successful_check_at?; monitoring_stopped_at?; updated_at; UQ(store_product_id, region, currency) |
| price_snapshots         | id PK; store_product_id FK; region; currency; original_price?; current_price?; availability_status; observed_at                                                                                                             |
| promotions              | id PK; store_product_id FK; region; currency; initial_price; lowest_price; started_at; ended_at?; closure_reason?; expected_end_at?; created_at                                                                             |
| notifications           | id PK; promotion_id FK; guild_id FK; channel_id; type; status; price_at_notification; attempts; next_attempt_at?; discord_message_id?; last_error?; created_at; sent_at?                                                    |
| notification_recipients | notification_id PK/FK; user_id PK/FK                                                                                                                                                                                        |

### Relacionamentos e integridade referencial

| FK de origem                            | Destino           | Exclusão |
| --------------------------------------- | ----------------- | -------- |
| guild_memberships.user_id               | users.id          | CASCADE  |
| guild_memberships.guild_id              | guilds.id         | CASCADE  |
| store_products.store_id                 | stores.id         | RESTRICT |
| store_products.game_id                  | games.id          | RESTRICT |
| wishlist_items.user_id                  | users.id          | CASCADE  |
| wishlist_items.store_product_id         | store_products.id | RESTRICT |
| current_prices.store_product_id         | store_products.id | RESTRICT |
| price_snapshots.store_product_id        | store_products.id | RESTRICT |
| promotions.store_product_id             | store_products.id | RESTRICT |
| notifications.promotion_id              | promotions.id     | RESTRICT |
| notifications.guild_id                  | guilds.id         | RESTRICT |
| notification_recipients.notification_id | notifications.id  | CASCADE  |
| notification_recipients.user_id         | users.id          | CASCADE  |

A separação reduz redundância; preços atuais e snapshots têm finalidades distintas. Não se afirma normalização formal completa sem análise de todas as dependências funcionais.

## 4. Modelo físico — dicionário de dados

Convenções: `UUID` PK simples com `gen_random_uuid()`; `TIMESTAMPTZ` para instantes; `INTEGER` em centavos; `VARCHAR` com CHECK para estados fechados; identificadores Discord são strings. Nas tabelas abaixo, todos os campos são NOT NULL exceto os marcados `?`. `created_at`, `updated_at`, `joined_at`, `observed_at` usam `NOW()` quando presentes, salvo indicação específica. `updated_at` não possui trigger: a aplicação deve atualizá-lo.

| Tabela                  | Colunas e tipos físicos                                                                                                                                                                                                                                                                                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| users                   | id UUID; discord_id VARCHAR(20); status VARCHAR(20) DEFAULT ACTIVE; notifications_enabled BOOLEAN DEFAULT TRUE; suspended_at? TIMESTAMPTZ; purge_at? TIMESTAMPTZ; created_at, updated_at TIMESTAMPTZ                                                                                                                   |
| guilds                  | id UUID; discord_id VARCHAR(20); is_authorized BOOLEAN DEFAULT FALSE; notification_channel_id? VARCHAR(20); created_at, updated_at TIMESTAMPTZ                                                                                                                                                                         |
| guild_memberships       | user_id, guild_id UUID; joined_at TIMESTAMPTZ; left_at? TIMESTAMPTZ                                                                                                                                                                                                                                                    |
| stores                  | id UUID; code VARCHAR(30); name VARCHAR(100); is_enabled BOOLEAN DEFAULT TRUE                                                                                                                                                                                                                                          |
| games                   | id UUID; name VARCHAR(255); image_url? TEXT; created_at, updated_at TIMESTAMPTZ                                                                                                                                                                                                                                        |
| store_products          | id, store_id UUID; game_id? UUID; external_id_type VARCHAR(30) DEFAULT APP; external_id VARCHAR(100); name VARCHAR(255); product_type VARCHAR(20) DEFAULT GAME; store_url TEXT; image_url? TEXT; created_at, updated_at TIMESTAMPTZ                                                                                    |
| wishlist_items          | id, user_id, store_product_id UUID; alert_mode VARCHAR(20); target_price? INTEGER; currency CHAR(3) DEFAULT BRL; is_paused BOOLEAN DEFAULT FALSE; created_at, updated_at TIMESTAMPTZ                                                                                                                                   |
| current_prices          | id, store_product_id UUID; region CHAR(2) DEFAULT BR; currency CHAR(3) DEFAULT BRL; original_price?, current_price? INTEGER; availability_status VARCHAR(20) DEFAULT UNKNOWN; last_checked_at?, last_successful_check_at?, monitoring_stopped_at? TIMESTAMPTZ; updated_at TIMESTAMPTZ                                  |
| price_snapshots         | id, store_product_id UUID; region CHAR(2) DEFAULT BR; currency CHAR(3) DEFAULT BRL; original_price?, current_price? INTEGER; availability_status VARCHAR(20); observed_at TIMESTAMPTZ                                                                                                                                  |
| promotions              | id, store_product_id UUID; region CHAR(2) DEFAULT BR; currency CHAR(3) DEFAULT BRL; initial_price, lowest_price INTEGER; started_at TIMESTAMPTZ (sem default); ended_at?, expected_end_at? TIMESTAMPTZ; closure_reason? VARCHAR(30); created_at TIMESTAMPTZ                                                            |
| notifications           | id, promotion_id, guild_id UUID; channel_id VARCHAR(20); type VARCHAR(30); status VARCHAR(20) DEFAULT PENDING; price_at_notification INTEGER; attempts SMALLINT DEFAULT 0; next_attempt_at? TIMESTAMPTZ DEFAULT NOW(); discord_message_id? VARCHAR(20); last_error? TEXT; created_at TIMESTAMPTZ; sent_at? TIMESTAMPTZ |
| notification_recipients | notification_id, user_id UUID                                                                                                                                                                                                                                                                                          |

### Restrições de domínio no DDL

- `users`: Discord ID numérico de 1 a 20 caracteres; ACTIVE sem datas de suspensão/expurgo; SUSPENDED com ambas as datas e purge_at posterior à suspensão. O prazo exato de sete dias é responsabilidade da aplicação.
- `guilds`: Discord ID numérico de 1 a 20 caracteres; servidor não autorizado por padrão.
- `guild_memberships`: saída não anterior à entrada.
- `store_products`: GAME, DLC, DEMO, BUNDLE, OTHER; GAME exige game_id. Identidade externa inclui tipo (APP por padrão); o SQL não restringe a lista de tipos externos.
- `wishlist_items`: ANY_DISCOUNT exige target_price nulo; TARGET_PRICE exige valor não negativo.
- `current_prices`: UNKNOWN, AVAILABLE, UNAVAILABLE; `price_snapshots`: AVAILABLE, UNAVAILABLE. Preços não negativos quando presentes; atual não superior ao original quando ambos conhecidos; AVAILABLE exige preço atual.
- `promotions`: menor preço não negativo e não superior ao inicial; encerramento não anterior ao início; encerramento e motivo presentes juntos ou ambos nulos. Motivos DISCOUNT_ENDED e MONITORING_STOPPED.
- `notifications`: NEW_PROMOTION ou PRICE_REDUCED; PENDING, SENT, FAILED ou CANCELLED; preço e tentativas não negativos; SENT exige sent_at e discord_message_id.

### Índices adicionais do SQL

| Índice                       | Colunas / condição                                                |
| ---------------------------- | ----------------------------------------------------------------- |
| idx_users_pending_purge      | purge_at WHERE status='SUSPENDED'                                 |
| idx_memberships_guild        | guild_id                                                          |
| idx_products_game            | game_id                                                           |
| idx_wishlist_active_products | store_product_id WHERE is_paused=FALSE                            |
| idx_price_history_lookup     | store_product_id, region, currency, observed_at DESC              |
| uq_open_promotion            | UNIQUE(store_product_id, region, currency) WHERE ended_at IS NULL |
| idx_notifications_pending    | next_attempt_at WHERE status='PENDING'                            |
| idx_notifications_promotion  | promotion_id, guild_id                                            |
| idx_notifications_guild      | guild_id                                                          |
| idx_recipients_user          | user_id                                                           |

Além desses 10 índices, PKs e constraints UNIQUE criam seus próprios índices. O seed inicial cadastra STEAM com ON CONFLICT(code) DO NOTHING.

## 5. Regras que dependem da aplicação

| Regra                              | Estratégia planejada                                                                                                                             |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 40 jogos desejados por usuário     | Contagem global por identidade Discord, não por guild; validar inclusão e concorrência em transação.                                             |
| 80 DLCs por usuário                | Limite individual independente da quantidade de servidores; implementação futura.                                                                |
| 500 produtos distintos globalmente | Compartilhar consultas por produto, região e moeda; incluir DLCs; validar capacidade e concorrência.                                             |
| Catálogo sob demanda               | Criar registros quando necessários; não importar toda a loja antecipadamente.                                                                    |
| Histórico indeterminado            | Registrar mudanças e primeira observação após retomada; preservar dados compartilhados.                                                          |
| Produto sem interessados           | Interromper monitoramento, preservar histórico, fechar observação promocional com MONITORING_STOPPED; consultar novamente na retomada.           |
| Falha externa                      | Preservar último preço válido; não inferir gratuidade ou fim de promoção.                                                                        |
| Retenção pessoal                   | Suspender ao sair de todos os servidores autorizados; restaurar se retornar em sete dias; expurgar após prazo ou solicitação imediata.           |
| Deduplicação de alertas            | Controlar por usuário, servidor, ocorrência e preço; serializar registro e revalidar antes do envio. O DDL atual não garante essa regra sozinho. |
| Privacidade                        | Não revelar preços-alvo ou listas; menções públicas conforme preferências e autorização.                                                         |

## 6. Ambientes, migrations e privilégios

O schema de destino é `app`. Desenvolvimento usa `takamiya_dev`, testes `takamiya_test`, produção `takamiya`. A role migrator é dona de app, a role runtime recebe somente privilégios necessários. O SQL de referência usa nomes não qualificados; antes de converter em migrations, garantir schema explícito ou search_path controlado. Não executar diretamente em ambiente existente. Migrations TypeORM versionadas constituem a fonte oficial da estrutura aplicada, com synchronize e migrationsRun desativados. Validar primeiro em banco de testes isolado, incluindo grants, constraints, rollback quando seguro e compatibilidade com o código. Confirmar backup externo antes de modificar o banco de desenvolvimento.

## 7. Expansão prevista (fora do MVP)

| Relação candidata       | Finalidade                                                         |
| ----------------------- | ------------------------------------------------------------------ |
| linked_accounts         | Identidades externas verificadas; até cinco por usuário/plataforma |
| library_items           | Propriedade por produto/loja; biblioteca sem limite fixo           |
| library_sources         | Origem manual ou conta vinculada                                   |
| dlc_monitoring_settings | ALL_DLCS, SELECTED_DLCS, DISABLED                                  |
| dlc_subscriptions       | Seleção e monitoramento de DLCs; limite de 80 por usuário          |
| discovery_subscriptions | Preferências de descoberta                                         |

Estas relações são propostas de expansão, sem DDL definitivo neste documento. Propriedade deverá distinguir OWNED, NOT_OWNED e UNKNOWN.

## 8. Pontos de revisão antes da implementação

- Confirmar a versão do SQL no repositório: a consulta ao caminho docs/database/schema.sql retornou 404; a modelagem aqui usa a cópia original recuperada da biblioteca.
- Definir precisamente a contagem de jogos em múltiplas lojas e o efeito de itens pausados sobre as cotas; não confundir limite de wishlist com capacidade de monitoramento ativo.
- Validar a política de deduplicação e recuperação após falha entre envio Discord e persistência; não prometer entrega exatamente uma vez.
- Revisar a representação de consentimento para menções públicas: o DDL possui notifications_enabled, mas não um campo de consentimento específico.
- Revisar retenção de logs e notificações (30 e 90 dias são propostas no SQL), preservando dados necessários à deduplicação; sanitizar last_error.
- Confirmar viabilidade das fontes Steam e capacidade de 500 produtos antes de produção.
- Conferir regras reconstruídas RN124–RN132 com o responsável.

## 9. Rastreabilidade e próximos passos

Consultar `../requirements/functional-requirements.md`, `../requirements/non-functional-requirements.md`, `../requirements/business-rules.md` e `../adr/architecture-decisions.md`. O DER detalhado e o diagrama de classes serão produzidos na etapa 01.12.8; o diagrama de classes deve distinguir domínio de entidades ORM. Não foram executadas migrations, SQL, testes de banco ou alterações no GitHub nesta etapa documental.
