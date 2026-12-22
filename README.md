# GEV-Anleitungen

Mobile Web-Anleitungen der Gesamtelternvertretung. Pilot ist die Kalender-Anleitung für Eltern
(`/kalender/`). Die IServ-Anleitung für Elternvertretungen folgt im selben Repository unter `/iserv/`
und nutzt Starlight; der Kalender-Bereich besteht aus schlanken eigenen Astro-Seiten.

## Technik

- **Astro** (statische Ausgabe) mit **Starlight** für den späteren IServ-Bereich
- **Pagefind** (clientseitige Suche, kommt über Starlight) – kein Server, kein Tracking, keine Cookies
- Bilder als WebP/AVIF mit `srcset`, Hotspots und Lightbox; keine GIFs, keine Videos
- Geräte-Selector (iPhone / iPad, Android) mit Auto-Erkennung, `localStorage` und
  Deep-Link `?platform=ios|android`

## Lokale Entwicklung

Voraussetzungen: Node.js (aktuelle LTS-Version) und npm oder pnpm.

```bash
npm install
npm run dev        # Entwicklungsserver
npm run build      # Produktionsbuild nach dist/
npm run preview    # Build lokal ansehen
```

`pnpm install` / `pnpm build` funktionieren analog, falls pnpm installiert ist.

Der Entwicklungsserver läuft standardmäßig unter `http://localhost:4321/asgs-gev/`
(Basis-Pfad siehe unten).

## Konfiguration: Domain und Basis-Pfad

Site und Basis-Pfad sind zentral über Umgebungsvariablen steuerbar (Defaults in `astro.config.mjs`):

| Variable | Default | Bedeutung |
|---|---|---|
| `SITE_URL` | `https://iris-hermes.github.io` | Origin ohne Pfad |
| `BASE_PATH` | `/asgs-gev/` | Pfad, unter dem die Seite erreichbar ist (mit `/` am Anfang und Ende) |

Die Seite ist damit unter `https://iris-hermes.github.io/asgs-gev/` erreichbar. Ein Wechsel auf eine
eigene Domain ist später nur eine Änderung dieser beiden Werte (plus CNAME-Datei für GitHub Pages).
Die Defaults gehören zur GitHub-Org `iris-hermes` und zum Repo `asgs-gev`.

## Projektstruktur

```
src/
  data/kalender.ts         zentrale Kalender-URL und Plattform-Bezeichnungen
  data/screenshots.ts      Alt-Texte, Captions und Hotspots der Screenshots
  layouts/KalenderLayout.astro
  components/              PlatformSelector, CopyUrlButton, Screenshot, Step
  pages/
    kalender/              /kalender/ + iphone/ + android/ + rechner/ (Weiterleitung)
    impressum.astro        Platzhalter (Inhalte liefert die GEV)
    datenschutz.astro      Platzhalter (Inhalte liefert die GEV)
    index.astro            Weiterleitung auf /kalender/
  content/docs/iserv/      Starlight-Bereich für die spätere IServ-Anleitung
  assets/images/kalender/  PNG-/JPEG-Master und Bildderivate (WebP/AVIF, mehrbreiten)
  styles/kalender.css      Dark/Light/Druck, Barrierefreiheit
public/                    statische Dateien (derzeit leer)
```

## Bilder aufbereiten

Rohmaterial (ODT, PDF, `Bilder/`) bleibt im Nextcloud-Ordner der GEV und wird nie ins Repo kopiert.
Ins Repository kommen nur die aufbereiteten Derivate unter `src/assets/images/kalender/`.

Dateikonvention: optionale PNG-/JPEG-Master als `name.light.png` / `name.dark.png` oder
`name.light.jpg` / `name.dark.jpg`, Derivate als `name.w<breite>.light.webp` / `.avif` und
entsprechend `.dark.*`. Die Website zeigt bei einem Theme-Wechsel die passende Variante; fehlt eine
Dark-Variante, bleibt die Light-Variante sichtbar. Vorhandene Master werden für die Lightbox verwendet.

Beim älteren Android-App-Screenshot wurden die handgezeichneten roten Wachsmalkreise vor der
Skalierung entfernt und durch Hotspots ersetzt. Die aktuellen Google-Browser- und iPhone-Paare wurden
ohne pixelige Veränderung übernommen.

Beispiel für ein neues Derivat (ImageMagick 7):

```bash
magick quelle.png -strip -resize "800x>" -quality 88 \
  src/assets/images/kalender/beispiel.w800.light.webp
magick quelle.png -strip -resize "800x>" -quality 55 \
  src/assets/images/kalender/beispiel.w800.light.avif
```

- `-strip` entfernt Metadaten, jede Datei bleibt unter ca. 200 KB.
- Breiten so wählen, dass sie zur Bildgröße passen (z. B. 480, 800, 1280, Originalbreite).
- Neue Screenshots werden in `src/data/screenshots.ts` mit Alt-Text, Caption, Bildmaßen und
  Hotspots eingetragen. Mehrere Hotspots sind möglich; bei unterschiedlichen Light-/Dark-Zuschnitten
  werden die Prozentkoordinaten je Theme gepflegt.
- Werden PNG-Master pixelig verändert, anschließend verlustfrei mit `oxipng` nachkomprimieren.
  JPEG-Master werden nicht erneut als JPEG komprimiert; die Derivate entstehen als WebP/AVIF.
  Ein reines Umbenennen/Verschieben verändert die Originaldaten nicht.

## Deployment (GitHub Pages)

Deployment erfolgt über GitHub Pages aus dem Branch `main` mit dem Workflow
`.github/workflows/deploy.yml`:

1. Vor dem ersten Push mit Workflow-Datei ggf. den fehlenden Scope ergänzen:
   `gh auth refresh -s workflow` (bei Push per Deploy Key nicht nötig).
2. Repository `iris-hermes/asgs-gev` als **public** anlegen (Pages im Free-Org-Plan nur aus public
   Repos) und Remote verbinden.
3. In den Repository-Einstellungen unter **Pages** als Source „GitHub Actions“ wählen.
4. Push auf `main` baut die Seite mit `npm ci && npm run build` und veröffentlicht `dist/`.

Für anonyme Beiträge (Konvention aus dem Nachbarprojekt):

- Commit-Identität lokal setzen:
  `git config --local user.name "ih-bot"` und
  `git config --local user.email "ih-bot@iris-hermes.invalid"`
  (nicht `@users.noreply.github.com` mit fremdem Login verwenden).
- Push über einen repo-gebundenen Deploy Key (Schreibrecht, in 1Password), der vom
  Bot-/Zweitkonto der Org angelegt wurde; Deploy Keys anderer Konten werden bei Actions-Actor und
  PR-Attribution auf das erstellende Konto aufgelöst.
- GitHub legt neue Repos ggf. mit SHA-256-Objektformat an. Dann lokal
  `git init --object-format=sha256` verwenden – die Workflow-Actions sind entsprechend aktuell
  (`checkout@v7`, `setup-node@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`,
  `deploy-pages@v5`).

**Nichts davon ist in der Pilot-Session ausgeführt worden:** kein Remote, kein Push, kein Deploy.

## Noch offen (Freigabe durch den Eigentümer nötig)

- Repository `asgs-gev` anlegen und Remote verbinden
- optionale eigene Domain (bis dahin Defaults `iris-hermes.github.io/asgs-gev/`)
- Impressum und Datenschutzerklärung: Inhalte und Freigabe durch die GEV
- QR-Codes erst nach Domain-Entscheidung
- IServ-Bereich (`src/content/docs/iserv/`) mit der eigentlichen Anleitung füllen
- Desktop-Anleitung: Beispielanwendung wie Outlook, Thunderbird oder Apple Kalender noch auswählen;
  bis dahin gibt es keine eigene Desktop-Seite, nur eine Weiterleitung von `/kalender/rechner/`

## Regeln für Inhalte

- Sprache: Deutsch mit neutralem Anleitungston – Infinitiv für Schritte, gelegentlich „man“ und
  Passiv für Abläufe; keine Sie- oder Du-Ansprache.
- Keine echten Namen, E-Mail-Adressen, Klassen oder Konten in Text und Bildern; fiktive Beispiele
  verwenden. Ausnahme: Die aktuellen Google-Browser-Screenshots `google-web-add`, `google-web-url`,
  `google-web-result` und die iPhone-Screenshots `apple-calendar`, `apple-add`, `apple-subscription`,
  `apple-url`, `apple-title` sowie der Schulname im iPhone-Text wurden vom Eigentümer trotz sichtbarer
  Schul-/Termindetails ausdrücklich für die Veröffentlichung freigegeben.
- Die Kalender-URL steht nur einmal in `src/data/kalender.ts`.
- Kein Tracking, keine Analytics, keine Cookies.
