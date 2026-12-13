-- Takamiya | MVP v0.3.0 | PostgreSQL 18
-- Referencia consolidada de modelagem, 2026-12-10.
-- Referencia documental: nao executar diretamente como etapa do desenvolvimento.
-- Tabelas serao implementadas progressivamente por migrations TypeORM nos modulos.
-- Entidades e migrations de negocio ainda nao implementadas; PAUSE Environment Ready.
BEGIN;
CREATE TABLE users (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 discord_id VARCHAR(20) NOT NULL UNIQUE CHECK (discord_id ~ '^[0-9]{1,20}$'),
 status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE','SUSPENDED')),
 notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
 suspended_at TIMESTAMPTZ,
 purge_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CONSTRAINT ck_users_suspension CHECK ((status='ACTIVE' AND suspended_at IS NULL AND purge_at IS NULL) OR (status='SUSPENDED' AND suspended_at IS NOT NULL AND purge_at IS NOT NULL AND purge_at > suspended_at))
);
CREATE TABLE guilds (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 discord_id VARCHAR(20) NOT NULL UNIQUE CHECK (discord_id ~ '^[0-9]{1,20}$'),
 is_authorized BOOLEAN NOT NULL DEFAULT FALSE,
 notification_channel_id VARCHAR(20),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE guild_memberships (
 user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 guild_id UUID NOT NULL REFERENCES guilds(id) ON DELETE CASCADE,
 joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 left_at TIMESTAMPTZ,
 PRIMARY KEY (user_id,guild_id),
 CHECK (left_at IS NULL OR left_at >= joined_at)
);
CREATE TABLE stores (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 code VARCHAR(30) NOT NULL UNIQUE,
 name VARCHAR(100) NOT NULL,
 is_enabled BOOLEAN NOT NULL DEFAULT TRUE
);
CREATE TABLE games (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 name VARCHAR(255) NOT NULL,
 image_url TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE store_products (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 store_id UUID NOT NULL REFERENCES stores(id) ON DELETE RESTRICT,
 game_id UUID REFERENCES games(id) ON DELETE RESTRICT,
 external_id_type VARCHAR(30) NOT NULL DEFAULT 'APP',
 external_id VARCHAR(100) NOT NULL,
 name VARCHAR(255) NOT NULL,
 product_type VARCHAR(20) NOT NULL DEFAULT 'GAME' CHECK (product_type IN ('GAME','DLC','DEMO','BUNDLE','OTHER')),
 store_url TEXT NOT NULL,
 image_url TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CONSTRAINT uq_store_external_product UNIQUE (store_id,external_id_type,external_id),
 CONSTRAINT ck_game_product_identity CHECK (product_type <> 'GAME' OR game_id IS NOT NULL)
);
CREATE TABLE wishlist_items (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 store_product_id UUID NOT NULL REFERENCES store_products(id) ON DELETE RESTRICT,
 alert_mode VARCHAR(20) NOT NULL CHECK (alert_mode IN ('ANY_DISCOUNT','TARGET_PRICE')),
 target_price INTEGER,
 currency CHAR(3) NOT NULL DEFAULT 'BRL',
 is_paused BOOLEAN NOT NULL DEFAULT FALSE,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CONSTRAINT uq_wishlist_product UNIQUE (user_id,store_product_id),
 CONSTRAINT ck_wishlist_target_price CHECK ((alert_mode='ANY_DISCOUNT' AND target_price IS NULL) OR (alert_mode='TARGET_PRICE' AND target_price IS NOT NULL AND target_price >= 0))
);
CREATE TABLE current_prices (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 store_product_id UUID NOT NULL REFERENCES store_products(id) ON DELETE RESTRICT,
 region CHAR(2) NOT NULL DEFAULT 'BR',
 currency CHAR(3) NOT NULL DEFAULT 'BRL',
 original_price INTEGER,
 current_price INTEGER,
 availability_status VARCHAR(20) NOT NULL DEFAULT 'UNKNOWN' CHECK (availability_status IN ('UNKNOWN','AVAILABLE','UNAVAILABLE')),
 last_checked_at TIMESTAMPTZ,
 last_successful_check_at TIMESTAMPTZ,
 monitoring_stopped_at TIMESTAMPTZ,
 updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CONSTRAINT uq_current_price_region UNIQUE (store_product_id,region,currency),
 CHECK (original_price IS NULL OR original_price >= 0),
 CHECK (current_price IS NULL OR current_price >= 0),
 CHECK (original_price IS NULL OR current_price IS NULL OR current_price <= original_price),
 CHECK (availability_status <> 'AVAILABLE' OR current_price IS NOT NULL)
);
CREATE TABLE price_snapshots (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 store_product_id UUID NOT NULL REFERENCES store_products(id) ON DELETE RESTRICT,
 region CHAR(2) NOT NULL DEFAULT 'BR',
 currency CHAR(3) NOT NULL DEFAULT 'BRL',
 original_price INTEGER,
 current_price INTEGER,
 availability_status VARCHAR(20) NOT NULL CHECK (availability_status IN ('AVAILABLE','UNAVAILABLE')),
 observed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CHECK (original_price IS NULL OR original_price >= 0),
 CHECK (current_price IS NULL OR current_price >= 0),
 CHECK (original_price IS NULL OR current_price IS NULL OR current_price <= original_price),
 CHECK (availability_status <> 'AVAILABLE' OR current_price IS NOT NULL)
);
CREATE TABLE promotions (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 store_product_id UUID NOT NULL REFERENCES store_products(id) ON DELETE RESTRICT,
 region CHAR(2) NOT NULL DEFAULT 'BR',
 currency CHAR(3) NOT NULL DEFAULT 'BRL',
 initial_price INTEGER NOT NULL,
 lowest_price INTEGER NOT NULL,
 started_at TIMESTAMPTZ NOT NULL,
 -- ended_at registra fechamento da observacao, nao necessariamente fim real da oferta.
 ended_at TIMESTAMPTZ,
 closure_reason VARCHAR(30),
 expected_end_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 CHECK (initial_price >= 0 AND lowest_price >= 0 AND lowest_price <= initial_price),
 CHECK (ended_at IS NULL OR ended_at >= started_at),
 CONSTRAINT ck_promotion_closure CHECK ((ended_at IS NULL AND closure_reason IS NULL) OR (ended_at IS NOT NULL AND closure_reason IS NOT NULL AND closure_reason IN ('DISCOUNT_ENDED','MONITORING_STOPPED')))
);
CREATE TABLE notifications (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 promotion_id UUID NOT NULL REFERENCES promotions(id) ON DELETE RESTRICT,
 guild_id UUID NOT NULL REFERENCES guilds(id) ON DELETE RESTRICT,
 channel_id VARCHAR(20) NOT NULL,
 type VARCHAR(30) NOT NULL CHECK (type IN ('NEW_PROMOTION','PRICE_REDUCED')),
 status VARCHAR(20) NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING','SENT','FAILED','CANCELLED')),
 price_at_notification INTEGER NOT NULL CHECK (price_at_notification >= 0),
 attempts SMALLINT NOT NULL DEFAULT 0 CHECK (attempts >= 0),
 next_attempt_at TIMESTAMPTZ DEFAULT NOW(),
 discord_message_id VARCHAR(20),
 last_error TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
 sent_at TIMESTAMPTZ,
 CHECK (status <> 'SENT' OR (sent_at IS NOT NULL AND discord_message_id IS NOT NULL))
);
CREATE TABLE notification_recipients (
 notification_id UUID NOT NULL REFERENCES notifications(id) ON DELETE CASCADE,
 user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
 PRIMARY KEY (notification_id,user_id)
);
-- Indices adicionais (10).
CREATE INDEX idx_users_pending_purge ON users(purge_at) WHERE status='SUSPENDED';
CREATE INDEX idx_memberships_guild ON guild_memberships(guild_id);
CREATE INDEX idx_products_game ON store_products(game_id);
CREATE INDEX idx_wishlist_active_products ON wishlist_items(store_product_id) WHERE is_paused=FALSE;
CREATE INDEX idx_price_history_lookup ON price_snapshots(store_product_id,region,currency,observed_at DESC);
CREATE UNIQUE INDEX uq_open_promotion ON promotions(store_product_id,region,currency) WHERE ended_at IS NULL;
CREATE INDEX idx_notifications_pending ON notifications(next_attempt_at) WHERE status='PENDING';
CREATE INDEX idx_notifications_promotion ON notifications(promotion_id,guild_id);
CREATE INDEX idx_notifications_guild ON notifications(guild_id);
CREATE INDEX idx_recipients_user ON notification_recipients(user_id);
INSERT INTO stores(code,name,is_enabled) VALUES ('STEAM','Steam',TRUE) ON CONFLICT(code) DO NOTHING;
COMMIT;
-- Responsabilidades da aplicacao (nao garantidas apenas pelo DDL):
-- 40 desejos por usuario; 80 DLCs futuras; 500 produtos distintos globalmente.
-- Validar limites e reativacoes sob transacao; serializar registro de alertas.
-- Atualizar updated_at explicitamente; manter precos validos em falhas externas.
-- Historico: registrar alteracoes e primeira observacao apos retomada, mesmo se igual.
-- Fechar observacao promocional ao interromper monitoramento; nao afirmar fim real.
-- Deduplicar por usuario, servidor, ocorrencia e preco; revalidar antes de enviar.
-- Retencao pessoal de 7 dias; logs 30 dias e notificacoes 90 dias como propostas.
-- Nao apagar registros necessarios a deduplicacao de ofertas abertas.
-- Validar migrations, concorrencia, recuperacao de envio e politicas de backup.
