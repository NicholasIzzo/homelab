#!/bin/bash
# NAS backup with Restic to hpserver via SFTP.
# Runs as root on the NAS. See docs/backup-guide.md for design.

# -E: la trap ERR scatta anche dentro le funzioni (prima un errore in sqlite_snapshot
# chiudeva lo script senza scrivere lo stato: fallimenti silenziosi).
set -Eeuo pipefail

# ---- config ----
export RESTIC_REPOSITORY="sftp:nicholas@192.168.0.33:/home/nicholas/backups/nas-restic-repo"
export RESTIC_PASSWORD_FILE="/etc/restic/repo-password"

SOURCE=/volume1/docker
STAGING=/volume1/docker/_backup-staging
STATE_DIR=/var/lib/nas-backup
STATE_FILE="$STATE_DIR/state.json"
LOG_TAG="nas-backup"
KUMA_PUSH_URL_FILE=/etc/restic/kuma-push-url   # optional; if absent, no push
# Copia dello stato letta da Home Assistant (packages/sentinella.yaml -> "Backup NAS esito").
HA_STATE_COPY=/volume1/docker/homeassistant/config/sentinella/nas-backup.json

# ---- helpers ----
log() { logger -t "$LOG_TAG" -- "$*"; echo "[$(date -Iseconds)] $*"; }

# write_state <exit_code> <msg>: last_ok resta quello dell'ultima esecuzione riuscita
write_state() {
  mkdir -p "$STATE_DIR"
  local exit_code="$1" msg="$2" now last_ok=""
  now=$(date -Iseconds)
  [ -r "$STATE_FILE" ] && last_ok=$(jq -r '.last_ok // empty' "$STATE_FILE" 2>/dev/null || true)
  [ "$exit_code" = 0 ] && last_ok="$now"
  jq -n --arg run "$now" --argjson exit "$exit_code" --arg msg "$msg" --arg ok "$last_ok" \
    '{last_run: $run, exit: $exit, msg: $msg, last_ok: (if $ok == "" then null else $ok end)}' > "$STATE_FILE.tmp"
  chmod 644 "$STATE_FILE.tmp"
  mv "$STATE_FILE.tmp" "$STATE_FILE"
  if [ -d "$(dirname "$(dirname "$HA_STATE_COPY")")" ]; then
    mkdir -p "$(dirname "$HA_STATE_COPY")"
    cp "$STATE_FILE" "$HA_STATE_COPY" || true
  fi
}

# fail <rc> <msg>: errori di pre-flight, con stato scritto (prima uscivano senza traccia)
fail() { log "$2"; write_state "$1" "$2"; kuma_push down "$2"; exit "$1"; }

kuma_push() {
  local status="$1" msg="$2"
  [ -r "$KUMA_PUSH_URL_FILE" ] || return 0
  local url; url=$(cat "$KUMA_PUSH_URL_FILE")
  curl -fsS --max-time 10 "${url}?status=${status}&msg=$(printf '%s' "$msg" | jq -sRr @uri)" >/dev/null || true
}

# Immagine locale con sqlite già installato: costruita una volta sola (serve internet solo lì).
# Prima ogni notte si faceva "apk add sqlite" dentro alpine: se alle 3 rete o DNS non rispondevano,
# il backup moriva qui (20 e 21/12, 30/11: log fermo a "vaultwarden_server-1 running, online .backup").
SQLITE_IMAGE=local/nas-backup-sqlite:alpine3.20
ensure_sqlite_image() {
  docker image inspect "$SQLITE_IMAGE" >/dev/null 2>&1 && return 0
  log "building $SQLITE_IMAGE (once)"
  printf 'FROM alpine:3.20\nRUN apk add --no-cache sqlite\n' | docker build -q -t "$SQLITE_IMAGE" - >/dev/null
}

# sqlite_snapshot <container> <host_db_path> <staging_out_path>
sqlite_snapshot() {
  local container="$1" src="$2" out="$3"
  local dir; dir=$(dirname "$src")
  local file; file=$(basename "$src")
  mkdir -p "$(dirname "$out")"

  if ! docker ps --format '{{.Names}}' | grep -qx "$container"; then
    log "sqlite_snapshot: $container not running, direct copy"
    [ -f "$src" ] && cp -a "$src" "$out" || log "WARN: $src missing"
    return
  fi

  log "sqlite_snapshot: $container running, online .backup"
  docker run --rm --pull=never --network none \
    -v "$dir:/work:rw" \
    "$SQLITE_IMAGE" \
    sqlite3 "/work/${file}" ".backup /work/${file}.snapshot"
  mv "$dir/${file}.snapshot" "$out"
}

# ---- pre-flight ----
# il messaggio dice quale comando è fallito e dove: finisce nello stato e quindi in HA
trap 'rc=$?; trap - ERR; m="failed rc=$rc line $LINENO: ${BASH_COMMAND:0:150}"; log "$m"; write_state "$rc" "$m"; kuma_push down "$m"; exit $rc' ERR

command -v jq >/dev/null || { log "jq not installed"; exit 127; }   # serve anche a write_state
command -v restic >/dev/null || fail 127 "restic not installed"
[ -r "$RESTIC_PASSWORD_FILE" ] || fail 1 "password file missing"

log "start"

# ---- SQLite snapshots ----
ensure_sqlite_image
rm -rf "$STAGING"
mkdir -p "$STAGING"
sqlite_snapshot vaultwarden_server-1 \
  /volume1/docker/vaultwarden/db.sqlite3 \
  "$STAGING/vaultwarden/db.sqlite3"
sqlite_snapshot gitea \
  /volume1/docker/gitea/data/gitea/gitea.db \
  "$STAGING/gitea/gitea.db"
sqlite_snapshot semaphore \
  /volume1/docker/semaphore/data/database.sqlite \
  "$STAGING/semaphore/database.sqlite"

# ---- restic backup (single snapshot, source + staging) ----
log "restic backup starting"
restic backup "$SOURCE" "$STAGING" \
  --exclude '/volume1/docker/vaultwarden/db.sqlite3'      \
  --exclude '/volume1/docker/vaultwarden/db.sqlite3-wal'  \
  --exclude '/volume1/docker/vaultwarden/db.sqlite3-shm'  \
  --exclude '/volume1/docker/gitea/data/gitea/gitea.db'       \
  --exclude '/volume1/docker/gitea/data/gitea/gitea.db-wal'   \
  --exclude '/volume1/docker/gitea/data/gitea/gitea.db-shm'   \
  --exclude '/volume1/docker/semaphore/data/database.sqlite'      \
  --exclude '/volume1/docker/semaphore/data/database.sqlite-wal'  \
  --exclude '/volume1/docker/semaphore/data/database.sqlite-shm'  \
  --exclude '**/*.log' \
  --exclude '**/logs/*' \
  --tag daily

# ---- retention ----
log "retention"
restic forget \
  --keep-daily 7 --keep-weekly 4 --keep-monthly 6 \
  --prune

# ---- cleanup + state ----
rm -rf "$STAGING"
write_state 0 "ok"
kuma_push up "ok"
log "done"
