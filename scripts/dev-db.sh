#!/usr/bin/env bash
# Runs PostgreSQL 16 directly (no Docker) for environments without a Docker
# daemon, such as cloud dev containers. Data lives in .local/pg (git-ignored).
# Usage: scripts/dev-db.sh start|stop|status
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DATA="$ROOT/.local/pg/data"
LOG="$ROOT/.local/pg/postgres.log"
SOCKET_DIR="/tmp"
PORT="${PGPORT:-5432}"
USER_NAME="${POSTGRES_USER:-muhand}"
PASSWORD="${POSTGRES_PASSWORD:-muhand_dev_password}"

PG_BIN="$(ls -d /usr/lib/postgresql/16/bin 2>/dev/null || dirname "$(command -v pg_ctl)")"
PATH="$PG_BIN:$PATH"

run_as_pg() {
  # initdb/postgres refuse to run as root; use the postgres OS user when we are root.
  if [ "$(id -u)" = "0" ]; then
    su postgres -s /bin/bash -c "PATH=$PG_BIN:\$PATH $*"
  else
    bash -c "$*"
  fi
}

case "${1:-status}" in
  start)
    mkdir -p "$ROOT/.local/pg"
    if [ "$(id -u)" = "0" ]; then chown -R postgres:postgres "$ROOT/.local/pg"; fi
    FRESH=0
    if [ ! -f "$DATA/PG_VERSION" ]; then
      # Local socket: trust (OS-level access only). TCP: password (scram-sha-256).
      run_as_pg "initdb -D '$DATA' -U '$USER_NAME' --auth-local=trust --auth-host=scram-sha-256 -E UTF8 >/dev/null"
      FRESH=1
    fi
    run_as_pg "pg_ctl -D '$DATA' -l '$LOG' -o '-p $PORT -k $SOCKET_DIR -c listen_addresses=127.0.0.1' -w start"
    if [ "$FRESH" = "1" ]; then
      run_as_pg "psql -h $SOCKET_DIR -p $PORT -U '$USER_NAME' -d postgres -v ON_ERROR_STOP=1 -q \
        -c \"ALTER ROLE \\\"$USER_NAME\\\" PASSWORD '$PASSWORD'\" \
        -f '$ROOT/infra/postgres/init/001-control-plane.sql'"
      echo "Initialised cluster and control-plane database."
    fi
    ;;
  stop)
    run_as_pg "pg_ctl -D '$DATA' -m fast stop"
    ;;
  status)
    run_as_pg "pg_ctl -D '$DATA' status" || true
    ;;
  *)
    echo "usage: $0 start|stop|status" >&2
    exit 2
    ;;
esac
