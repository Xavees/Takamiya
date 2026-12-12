#!/usr/bin/env bash
set -euo pipefail

# Configura a exceção Git /app para node e verifica ferramentas/locale.
# Escreve na configuração Git do usuário; não conecta ao banco nem executa SQL.
for tool in git ssh psql pg_dump curl bash rg less ps unzip; do
  command -v "$tool"
done
test -s /etc/ssl/certs/ca-certificates.crt
# Reaplica apenas esta exceção após o VS Code copiar a configuração Git do host.
git config --global --replace-all safe.directory /app '^/app$'
git --version
git config --global --get-all safe.directory | grep -Fx /app
git -C /app rev-parse --show-toplevel
test "$(locale charmap)" = "UTF-8"
locale
perl -e 'print "Perl locale: OK\n";'
ssh -V
psql --version
node --version
npm --version
./node_modules/.bin/oxlint --version
./node_modules/.bin/prettier --version
./node_modules/.bin/tsc --version
./node_modules/.bin/vitest --version
