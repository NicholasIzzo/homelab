#!/usr/bin/env bash
# Pubblica le dashboard YAML (dashboards/*.yaml) su Home Assistant (NAS).
# Default: dry-run (mostra cosa farebbe). Con --apply esegue.
#
#   ./deploy-dashboard.sh           # dry-run
#   ./deploy-dashboard.sh --apply   # copia i file + aggiorna la registrazione + check_config
#
# La registrazione delle dashboard sta in lovelace-block.yaml (versionato) e viene scritta
# in coda a /config/configuration.yaml, sostituendo il blocco 'lovelace:' precedente
# SOLO se quel blocco è l'ultimo del file (altrimenti si ferma e chiede intervento a mano).
# Non riavvia HA: il riavvio serve solo se cambia lovelace-block.yaml (dashboard aggiunte/rimosse).
# Le modifiche ai file dashboards/*.yaml si vedono con "Aggiorna" dal menu ⋮ della dashboard.
set -euo pipefail

NAS="nicholasizzo@192.168.0.36"
CT="homeassistant"
HERE="$(cd "$(dirname "$0")" && pwd)"
BLOCK_FILE="$HERE/lovelace-block.yaml"
APPLY=0; [[ "${1:-}" == "--apply" ]] && APPLY=1
NEED_RESTART=0

ex() { ssh "$NAS" "docker exec -i $CT $*"; }

echo "==> 1. copio le dashboard in /config/dashboards/"
(( APPLY )) && ex mkdir -p /config/dashboards
for f in "$HERE"/dashboards/*.yaml; do
  n=$(basename "$f")
  if (( APPLY )); then ex sh -c "'cat > /config/dashboards/$n'" < "$f"; echo "    $n"
  else echo "[dry-run] $n -> /config/dashboards/$n"; fi
done

echo "==> 1b. copio i package (packages/*.yaml) in /config/packages/ (gli altri file lì non li tocco)"
for f in "$HERE"/packages/*.yaml; do
  [[ -e "$f" ]] || continue
  n=$(basename "$f")
  if (( APPLY )); then
    if ! ex sh -c "'cmp -s - /config/packages/$n'" < "$f"; then
      ex sh -c "'cat > /config/packages/$n'" < "$f"; echo "    $n (cambiato: serve riavvio o ricarica YAML)"; NEED_RESTART=1
    else echo "    $n (invariato)"; fi
  else echo "[dry-run] $n -> /config/packages/$n"; fi
done

echo "==> 1c. copio i file statici (www/*) in /config/www/ (serviti come /local/...; nessun riavvio)"
for f in "$HERE"/www/*; do
  [[ -f "$f" ]] || continue
  n=$(basename "$f")
  if (( APPLY )); then ex sh -c "'cat > /config/www/$n'" < "$f"; echo "    $n"
  else echo "[dry-run] $n -> /config/www/$n"; fi
done

echo "==> 1d. copio i file privati (privato/www/*, fuori da git: texture dalle foto di casa) in /config/www/casa3d/"
if compgen -G "$HERE/privato/www/*" > /dev/null; then
  (( APPLY )) && ex mkdir -p /config/www/casa3d
  for f in "$HERE"/privato/www/*; do
    [[ -f "$f" ]] || continue
    n=$(basename "$f")
    if (( APPLY )); then ex sh -c "'cat > /config/www/casa3d/$n'" < "$f"; echo "    $n"
    else echo "[dry-run] $n -> /config/www/casa3d/$n"; fi
  done
else
  echo "    nessuno (la card 3D usa texture generate)"
fi

echo "==> 2. registrazione dashboard in configuration.yaml"
CUR=$(ex python3 - get < "$HERE/lovelace_block.py")
WANT=$(sed '/^$/d' "$BLOCK_FILE")
if [[ "$(sed '/^$/d' <<<"$CUR")" == "$WANT" ]]; then
  echo "    già aggiornata"
else
  # il blocco esistente deve essere l'ultimo: dopo 'lovelace:' solo righe indentate o vuote
  if [[ -n "$CUR" ]] && tail -n +2 <<<"$CUR" | grep -qE '^[^[:space:]]'; then
    echo "!! il blocco 'lovelace:' non è in fondo a configuration.yaml: aggiornalo a mano"; exit 1
  fi
  NEED_RESTART=1
  TS=$(date +%Y%m%d-%H%M%S)
  if (( APPLY )); then
    ex cp /config/configuration.yaml "/config/configuration.yaml.bak-$TS"
    ex sh -c "'cat > /tmp/lovelace-block.yaml'" < "$BLOCK_FILE"
    ex python3 - set < "$HERE/lovelace_block.py"
    echo "    aggiornata (backup: configuration.yaml.bak-$TS)"
  else
    echo "[dry-run] backup configuration.yaml.bak-$TS, poi sostituirei il blocco 'lovelace:' con:"
    cat "$BLOCK_FILE"
  fi
fi

echo "==> 3. check_config"
if (( APPLY )); then
  ex python -m homeassistant --script check_config --config /config && echo "    OK"
else
  echo "[dry-run] python -m homeassistant --script check_config --config /config"
fi

if (( NEED_RESTART )); then
  echo
  echo "Registrazione dashboard o package cambiati: serve un riavvio di HA."
  echo "  ssh $NAS 'docker restart $CT'"
fi
