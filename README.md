# GhostForge Loadingscreen V1

Moderner FiveM-Loadingscreen mit Sidebar, News, Regeln, Changelog, Teamliste, Medienhintergrund und Musikplayer.

## Features

- Vollständig clientseitiger Loadingscreen
- Hintergrundvideo mit Fallback
- Screenshot-Karussell
- News-, Regel-, Update- und Team-Bereich
- Optionaler Live-Teamabruf über externe JSON-API
- Musikplayer mit Playlist, Shuffle und Lautstärkeregler
- Social-Link Modal für Discord, Website oder Shop

## Installation

# Wir empfehlen immer den letzten Release herunterzuladen!

1. Ordner `gf_loadingscreen` in den `resources`-Ordner legen.
2. In der `server.cfg` eintragen:

```cfg
ensure gf_loadingscreen
```

3. `script.js` öffnen und den `CONFIG`-Block anpassen.
4. Eigene Medien in `assets/` und `music/` ersetzen.

## Konfiguration

Die wichtigsten Einstellungen liegen oben in `script.js` im `CONFIG`-Block:

- `serverName` und `serverSub` für den angezeigten Namen
- `teamApiUrl` für eine optionale externe Team-API
- `screenshots` für das Karussell
- `socials` für Discord, Website oder Shop
- `news`, `rules` und `changelog` für Inhalte
- `playlist` für Musikdateien

Wenn keine externe Team-API genutzt wird, bleibt `teamApiUrl` leer. Dann wird automatisch die lokale Fallback-Teamliste angezeigt.

## Team-API Format

Optional kann `teamApiUrl` auf einen JSON-Endpunkt zeigen. Erwartetes Format:

```json
{
  "ok": true,
  "sections": [
    {
      "name": "Administration",
      "type": "rank",
      "color": "#4d9de0",
      "members": [
        {
          "display_name": "Max",
          "role_name": "Admin",
          "badge": "ADM",
          "color": "#4d9de0"
        }
      ]
    }
  ]
}
```

## Credits

Created by B2D2 | GhostForge.

Die Credits sind verpflichtend und dürfen bei Nutzung, Bearbeitung oder Weitergabe nicht entfernt, versteckt oder ersetzt werden. Ja, sogar dann nicht, wenn jemand meint, Copy/Paste wäre eine kreative Eigenleistung.

## Nutzung und Lizenz

Dieses Script ist kostenlos nutzbar, aber nicht rechtefrei. Es wird unter der **GhostForge Free Use License (GF-FUL) v1.0** bereitgestellt.

Für öffentliche Server und Weitergabe angepasster Versionen gilt:

- Credits bleiben verpflichtend erhalten.
- Eine kostenlose Lizenz muss über den offiziellen GhostForge Discord erworben werden.
- Für öffentliche Nutzung ist die Mitgliedschaft auf dem offiziellen GhostForge Discord erforderlich.
- Verkauf als eigenständiges Script ist nicht erlaubt.

Details stehen in `LICENSE` und `TERMS_OF_USE.md`.
