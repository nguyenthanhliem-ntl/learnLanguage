#!/usr/bin/env bash
# Backs up the app schema with Oracle Data Pump (expdp) and stores the .dmp file in deploy/backups/.
# Run from the project root on the server:  bash deploy/backup.sh
# Schedule daily at 2 a.m.:  crontab -e  ->  0 2 * * * cd /home/ubuntu/vocab && bash deploy/backup.sh >> deploy/backups/backup.log 2>&1
#
# Optional (in .env):
#   BACKUP_PASSPHRASE  encrypt the dump (AES-256, openssl) -> vocab_*.dmp.enc; keep the passphrase somewhere else!
#   BACKUP_REMOTE      copy the backup off this machine with rclone, e.g. "oci:vocab-backups" (Object Storage bucket)
#
# Passwords never appear on a command line (visible to other processes in "ps"): they are sent through stdin.
set -euo pipefail

cd "$(dirname "$0")/.."
# ENV_FILE / COMPOSE allow running with another env file or project (defaults: .env and docker compose)
ENV_FILE="${ENV_FILE:-.env}"
COMPOSE="${COMPOSE:-docker compose}"
set -a; source "$ENV_FILE"; set +a

KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y%m%d_%H%M%S)"
DUMP="vocab_${STAMP}.dmp"
IN_CONTAINER_DIR=/opt/oracle/oradata/backup
PARFILE="$IN_CONTAINER_DIR/.expdp_${STAMP}.par"
OUT_DIR=deploy/backups
mkdir -p "$OUT_DIR"
umask 077

# Directory inside the container (on the oracle-data volume) + directory object for Data Pump.
# sqlplus starts without credentials (/nolog); CONNECT comes through stdin.
$COMPOSE exec -T db bash -c "mkdir -p $IN_CONTAINER_DIR && chmod 700 $IN_CONTAINER_DIR"
$COMPOSE exec -T db sqlplus -s -L /nolog <<SQL
WHENEVER SQLERROR EXIT FAILURE
CONNECT system/"$ORACLE_ADMIN_PASSWORD"@//localhost/FREEPDB1
CREATE OR REPLACE DIRECTORY VOCAB_BACKUP AS '$IN_CONTAINER_DIR';
GRANT READ, WRITE ON DIRECTORY VOCAB_BACKUP TO $DB_USERNAME;
EXIT
SQL

# expdp reads the credentials from a parameter file (written through stdin, readable only by its owner)
printf 'userid="%s/%s@//localhost/FREEPDB1"\n' "$DB_USERNAME" "$DB_PASSWORD" \
  | $COMPOSE exec -T db bash -c "umask 077 && cat > $PARFILE"
cleanup() { $COMPOSE exec -T db rm -f "$PARFILE" >/dev/null 2>&1 || true; }
trap cleanup EXIT

$COMPOSE exec -T db expdp parfile="$PARFILE" \
  schemas="$DB_USERNAME" directory=VOCAB_BACKUP dumpfile="$DUMP" logfile="${DUMP%.dmp}.log"

$COMPOSE cp "db:$IN_CONTAINER_DIR/$DUMP" "$OUT_DIR/$DUMP"
$COMPOSE exec -T db rm -f "$IN_CONTAINER_DIR/$DUMP" "$IN_CONTAINER_DIR/${DUMP%.dmp}.log"

RESULT="$OUT_DIR/$DUMP"
if [ -n "${BACKUP_PASSPHRASE:-}" ]; then
  # Passphrase from the environment, not the command line
  openssl enc -aes-256-cbc -pbkdf2 -salt -in "$RESULT" -out "$RESULT.enc" -pass env:BACKUP_PASSPHRASE
  rm -f "$RESULT"
  RESULT="$RESULT.enc"
fi

if [ -n "${BACKUP_REMOTE:-}" ]; then
  # A copy outside this machine (a broken disk or a deleted VM must not take the backups with it)
  rclone copy "$RESULT" "$BACKUP_REMOTE"
fi

# Delete local backups older than KEEP_DAYS days
find "$OUT_DIR" \( -name 'vocab_*.dmp' -o -name 'vocab_*.dmp.enc' \) -mtime +"$KEEP_DAYS" -delete

echo "Đã sao lưu: $RESULT${BACKUP_REMOTE:+ (đã chép lên $BACKUP_REMOTE)}"
