# Backlog

## Login mit Passwort statt API-Key eintippen
Wunsch: Passwort (z.B. „joker") eingeben, dann ist der OpenAI-Key automatisch da.

Haken: Die App liegt öffentlich auf GitHub Pages. Ein Key, der in der App steckt,
ist für jeden lesbar — auch verschlüsselt, wenn das Passwort kurz ist (ein
Wort wie „joker" ist in Sekunden durchprobiert). OpenAI sperrt außerdem Keys
automatisch, die in öffentlichen GitHub-Repos auftauchen.

Mögliche Wege:
1. **Kleiner Server als Türsteher** (z.B. Cloudflare Worker, kostenlos): Key liegt
   nur dort, die App schickt das Passwort mit. Sicher, etwas Einrichtung.
2. **Einrichtungs-Link pro Handy**: Link mit Key im `#`-Teil der Adresse
   (wird nicht an den Server geschickt), einmal antippen → Key gespeichert.
   Einfach, aber der Link selbst muss geheim bleiben.
3. Key verschlüsselt in der App mit **langer Passphrase** (4+ Zufallswörter).
