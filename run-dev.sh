#!/usr/bin/env bash
# Roda o playground do numbr localmente (esbuild + live reload).
# Uso: ./run-dev.sh [porta]
set -euo pipefail

cd "$(dirname "$0")"

HOST="${HOST:-127.0.0.1}"
PORT="${1:-${PORT:-3000}}"

if ! command -v node >/dev/null 2>&1; then
  echo "Erro: node nao encontrado no PATH." >&2
  exit 1
fi

if [ ! -d node_modules ]; then
  echo "[numbr] instalando dependencias..."
  npm install
fi

# Se a porta estiver ocupada, procura a proxima livre.
while lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; do
  echo "[numbr] porta $PORT ocupada, tentando $((PORT + 1))..."
  PORT=$((PORT + 1))
done

URL="http://${HOST}:${PORT}"
echo ""
echo "  ➜  Abra no browser: ${URL}"
echo "     (Ctrl+C para parar)"
echo ""

export HOST PORT
exec node scripts/dev-server.js
