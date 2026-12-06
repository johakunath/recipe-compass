# Recipe Compass aufs Handy bringen

Die App ist fürs Handy fertig vorbereitet: eigenes Symbol, läuft vom
Home-Bildschirm wie eine App (ohne Browser-Leiste), passt sich an
Notch und Wischleiste an.

Was noch fehlt, ist **eine Internetadresse**. Im Moment läuft die App nur
auf deinem PC (`localhost`), und den kann dein Handy nicht erreichen.

---

## Schritt 1: Die App ins Internet stellen

**Empfehlung: GitHub Pages** — kostenlos, sicher (https), bleibt dauerhaft.
Du bist auf diesem PC schon bei GitHub angemeldet (Konto `johakunath`).

Sag Claude einfach: **„Stell die App auf GitHub Pages."**
Claude legt dann ein Repository an und schaltet Pages ein. Danach ist die
App unter dieser Adresse erreichbar:

    https://johakunath.github.io/recipe-compass/

Gut zu wissen:
- Das Repository ist **öffentlich** — jeder mit dem Link sieht den Code.
  Das ist unkritisch: Im Code stehen **keine Schlüssel**. Die API-Keys
  liegen nur im Browser des jeweiligen Geräts.
- Fremde, die den Link finden, können die App nur mit einem **eigenen**
  OpenAI-Key nutzen. Dein Guthaben ist nicht in Gefahr.
- Nach jeder Änderung an der App muss sie neu hochgeladen werden
  („Aktualisier die App auf GitHub Pages").

### Nur mal kurz testen (ohne Internet-Veröffentlichung)
Solange der PC läuft und das Handy im selben WLAN ist:

    http://192.168.178.27:3000

Windows fragt dabei evtl. einmal, ob Node.js ins Netzwerk darf → erlauben.
Für den Alltag taugt das nicht (PC muss an sein, nur zu Hause, kein https —
„Teilen" fällt dann auf „Kopieren" zurück).

---

## Schritt 2: Aufs Handy legen

**iPhone (Safari):**
1. Adresse in **Safari** öffnen (nicht Chrome — nur Safari kann das).
2. Unten auf **Teilen** (Quadrat mit Pfeil nach oben).
3. **„Zum Home-Bildschirm"** → Name „Kochkompass" lassen → **Hinzufügen**.

**Android (Chrome):**
1. Adresse in **Chrome** öffnen.
2. Oben rechts **⋮** → **„Zum Startbildschirm hinzufügen"**
   (manchmal heißt es „App installieren").
3. Bestätigen.

---

## Schritt 3: Einrichten (einmal pro Handy)

1. App vom Home-Bildschirm öffnen.
2. Unten **⚙️ Quellen & API-Key**.
3. **OpenAI-Key** einfügen (aus deiner Notizen-App kopieren) → Speichern.
4. **🔌 Verbindung testen** → muss grün werden.
5. Optional: Unsplash-Key für schönere Fotos.
6. Quellen nach Geschmack an-/abhaken.

## Für deine Frau

Link schicken, sie macht Schritt 2 und 3 auf ihrem Handy.

- Sie kann **deinen** OpenAI-Key nehmen — dann läuft alles über dein
  Guthaben (bei normaler Nutzung Cent-Beträge im Monat). Oder du legst
  unter platform.openai.com einen **zweiten Key** an, z.B. „Recipe Compass – 2. Handy";
  dann siehst du getrennt, was wer verbraucht, und kannst ihn einzeln
  sperren.
- **Favoriten, Einkaufslisten und Einstellungen sind pro Handy.**
  Was du speicherst, sieht sie nicht und umgekehrt. Ein gemeinsamer
  Speicher wäre ein eigenes, späteres Projekt.
- Schick ihr den Key nicht per WhatsApp-Gruppe o.ä. — am besten
  persönlich eintippen oder über einen sicheren Weg.

---

## Was auf dem Handy noch nicht getestet ist

Getestet wurde in Handy-Größe im Browser am PC. Auf einem echten
Telefon noch offen:
- **„📅 In Google Kalender"**: öffnet je nach Handy die Kalender-App
  oder die Kalender-Webseite. Klappt das nicht, nimm
  **„Andere Kalender-App (.ics-Datei)"** — die öffnet sich in jeder
  Kalender-App.
- **„📤 Teilen"**: öffnet das Teilen-Menü des Handys (WhatsApp, Notizen …).
  Funktioniert nur über https, also nach Schritt 1.
