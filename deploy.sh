#!/usr/bin/env bash
# Gera o dist/ e publica no GitHub Pages.
#
# Uso:
#   ./deploy.sh                      # testa, gera o dist/, commita tudo e envia
#   ./deploy.sh -m "nova versao"     # define a mensagem do commit
#   ./deploy.sh --only-dist          # commita apenas o dist/
#   ./deploy.sh --no-push            # gera e commita, sem enviar
#   ./deploy.sh --skip-tests         # pula typecheck e testes
#   ./deploy.sh -y                   # nao pergunta antes de commitar
set -euo pipefail

cd "$(dirname "$0")"

SITE_URL="https://gustavotrott.github.io/numbr/dist/"
MESSAGE=""
ASSUME_YES=0
ONLY_DIST=0
PUSH=1
RUN_TESTS=1

usage() {
  sed -n '2,10p' "$0" | sed 's/^# \{0,1\}//'
}

while [ $# -gt 0 ]; do
  case "$1" in
    -m|--message)
      MESSAGE="${2:-}"
      if [ -z "$MESSAGE" ]; then echo "Erro: -m precisa de uma mensagem." >&2; exit 1; fi
      shift 2 ;;
    -y|--yes) ASSUME_YES=1; shift ;;
    --only-dist) ONLY_DIST=1; shift ;;
    --no-push) PUSH=0; shift ;;
    --skip-tests) RUN_TESTS=0; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Opcao desconhecida: $1" >&2; usage; exit 1 ;;
  esac
done

step() { printf '\n[numbr] %s\n' "$1"; }
fail() { printf '\n[numbr] erro: %s\n' "$1" >&2; exit 1; }

command -v node >/dev/null 2>&1 || fail "node nao encontrado no PATH."
command -v git  >/dev/null 2>&1 || fail "git nao encontrado no PATH."
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || fail "isto nao e um repositorio git."

BRANCH="$(git rev-parse --abbrev-ref HEAD)"

if [ ! -d node_modules ]; then
  step "instalando dependencias..."
  npm install
fi

if [ "$RUN_TESTS" -eq 1 ]; then
  step "verificando tipos..."
  npm run typecheck
  step "rodando os testes..."
  npm test
else
  step "testes pulados (--skip-tests)."
fi

step "gerando o dist/..."
npm run build:static

# A marca da build e o hash do conteudo do dist/, entao rodar o deploy de novo
# sem nenhuma mudanca nao gera commit novo. Depois do push ela serve para
# conferir se o site ja esta servindo exatamente esta build.
DIST_FILES="$(find dist -type f ! -name build.txt | LC_ALL=C sort)"
STAMP="$(printf '%s\n%s\n' "$DIST_FILES" "$(printf '%s\n' "$DIST_FILES" | git hash-object --stdin-paths)" | git hash-object --stdin | cut -c1-16)"
printf '%s\n' "$STAMP" > dist/build.txt

# O GitHub Pages ignora o Jekyll quando existe este arquivo.
[ -f .nojekyll ] || touch .nojekyll

if [ "$ONLY_DIST" -eq 1 ]; then
  PATHS=(dist .nojekyll)
else
  PATHS=(.)
fi

if [ -z "$(git status --porcelain -- "${PATHS[@]}")" ]; then
  step "nada novo para commitar."
else
  step "mudancas a commitar:"
  git status --short -- "${PATHS[@]}"

  if [ "$ONLY_DIST" -eq 0 ]; then
    OUTSIDE="$(git status --porcelain | grep -v '^.. dist/' | grep -v '^.. .nojekyll' || true)"
    if [ -n "$OUTSIDE" ]; then
      printf '\n[numbr] atencao: o commit inclui mudancas fora do dist/. Use --only-dist para publicar so o site.\n'
    fi
  fi

  if [ "$ASSUME_YES" -eq 0 ]; then
    printf '\nCommitar e publicar em %s? [s/N] ' "$BRANCH"
    read -r ANSWER
    case "$ANSWER" in
      s|S|y|Y|sim|SIM) ;;
      *) fail "cancelado. O dist/ ja foi gerado." ;;
    esac
  fi

  # O commit e limitado a estes caminhos, para nao arrastar o que ja estava no index.
  git add -- "${PATHS[@]}"
  git commit -m "${MESSAGE:-deploy: atualiza o playground ($(date '+%Y-%m-%d %H:%M'))}" -- "${PATHS[@]}"
fi

if [ "$PUSH" -eq 0 ]; then
  step "push pulado (--no-push). Envie com: git push origin $BRANCH"
  exit 0
fi

step "enviando para origin/$BRANCH..."
git push origin "$BRANCH"

step "aguardando o GitHub Pages publicar..."
PUBLISHED=0
for _ in $(seq 1 40); do
  REMOTE="$(curl -fsSL "${SITE_URL}build.txt?t=$(date +%s)" 2>/dev/null || true)"
  if [ "$(printf '%s' "$REMOTE" | tr -d '\r\n')" = "$(printf '%s' "$STAMP" | tr -d '\r\n')" ]; then
    PUBLISHED=1
    break
  fi
  printf '.'
  sleep 5
done
printf '\n'

if [ "$PUBLISHED" -eq 1 ]; then
  step "no ar: $SITE_URL"
else
  step "o push foi feito, mas o site ainda nao serviu esta build."
  cat <<EOF

  Isso costuma ser so demora do GitHub Pages. Abra $SITE_URL daqui a pouco.
  Se continuar desatualizado, confira em Settings > Pages do repositorio se a
  publicacao esta configurada para a branch $BRANCH e a pasta raiz (/).
EOF
fi
