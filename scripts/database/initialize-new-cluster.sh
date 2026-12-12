#!/usr/bin/env bash
set -euo pipefail

# Only mount in docker-entrypoint-initdb.d. Never invoke against an existing cluster.
case "${TAKAMIYA_ENV:-}" in
  development) database=takamiya_dev; app_user=takamiya_app_dev; migration_user=takamiya_migrator_dev ;;
  test) database=takamiya_test; app_user=takamiya_app_test; migration_user=takamiya_migrator_test ;;
  production) database=takamiya; app_user=takamiya_app; migration_user=takamiya_migrator ;;
  *) echo 'Invalid new-cluster environment.' >&2; exit 1 ;;
esac
if [[ "${POSTGRES_DB:-}" != "$database" || "${POSTGRES_USER:-}" == "$app_user" || "${POSTGRES_USER:-}" == "$migration_user" ]]; then
  echo 'Invalid new-cluster administrative configuration.' >&2
  exit 1
fi
: "${DB_PASSWORD:?Runtime password is required for new-cluster initialization}"
: "${MIGRATION_DB_PASSWORD:?Migration password is required for new-cluster initialization}"
export TAKAMIYA_APP_ROLE="$app_user" TAKAMIYA_MIGRATION_ROLE="$migration_user"
# Read passwords from the environment inside psql, not from command-line arguments.
if ! psql --no-psqlrc --set=ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" >/dev/null 2>&1 <<'SQL'
\getenv database POSTGRES_DB
\getenv app_role TAKAMIYA_APP_ROLE
\getenv migration_role TAKAMIYA_MIGRATION_ROLE
\getenv app_password DB_PASSWORD
\getenv migration_password MIGRATION_DB_PASSWORD
SET log_statement = 'none';
SET log_min_error_statement = 'panic';
BEGIN;
CREATE ROLE :"app_role" LOGIN PASSWORD :'app_password' NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS;
CREATE ROLE :"migration_role" LOGIN PASSWORD :'migration_password' NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOREPLICATION NOBYPASSRLS;
REVOKE ALL ON DATABASE :"database" FROM PUBLIC;
GRANT CONNECT ON DATABASE :"database" TO :"app_role", :"migration_role";
REVOKE ALL ON SCHEMA public FROM PUBLIC;
CREATE SCHEMA app AUTHORIZATION :"migration_role";
GRANT USAGE ON SCHEMA app TO :"app_role";
ALTER ROLE :"app_role" SET search_path TO app, pg_catalog;
ALTER ROLE :"migration_role" SET search_path TO app, pg_catalog;
COMMIT;
SQL
then
  echo 'New-cluster role initialization failed; no credentials are printed.' >&2
  exit 1
fi
