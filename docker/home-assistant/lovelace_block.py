# Eseguito DENTRO il container homeassistant da deploy-dashboard.sh (via stdin: python3 - <cmd>).
#   get -> stampa il blocco 'lovelace:' attuale (da lì a fine file)
#   set -> sostituisce quel blocco con /tmp/lovelace-block.yaml (o lo aggiunge in coda se manca)
import sys

P = "/config/configuration.yaml"
s = open(P, encoding="utf-8").read()
i = s.find("\nlovelace:")

if sys.argv[1] == "get":
    print(s[i + 1:] if i >= 0 else "", end="")
elif sys.argv[1] == "set":
    block = open("/tmp/lovelace-block.yaml", encoding="utf-8").read()
    s = (s[:i] if i >= 0 else s).rstrip("\n") + "\n" + block
    open(P, "w", encoding="utf-8").write(s)
