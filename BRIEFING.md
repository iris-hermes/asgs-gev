# Briefing: Schul-Anleitungen der GEV als mobile Web-Anleitung

Pilot: **Kalender-Anleitung**. Die IServ-Anleitung folgt danach im selben Repo.

---

## 1. Ausgangslage

Zwei Anleitungen existieren aktuell als LibreOffice-Dokumente, PDF und ein LibreOffice-HTML-Export.
Alle liegen in einem **Nextcloud-synchronisierten** Ordner und dürfen **nicht** ins Repo.

Quellordner (Elternordner: `~/IServ-NextCloud-GEVV/GEVV/Anleitungen/`):

| Dokument | Inhalt | Assets |
|---|---|---|
| `Anleitung Kalender Anna-…-Schule/` | 2 Kapitel: Apple Kalender, Google Kalender | 5 Screenshots in `Bilder/` |
| `IServ Anleitung für EVs/` | 29 Seiten PDF, 9 Kapitel (App, Browser, Foren, Adressbuch, Verteilerliste, Weiterleitung, Benachrichtigungen, Wolke/Dateien) | 43 Screenshots in `Bilder/` |

Der Ordnername des Kalender-Ordners enthält den Schulnamen – bitte per `ls` im Elternordner auflösen, nicht raten.

Verworfen: der 12,4-MB-LibreOffice-HTML-Export (Bilder als base64, kein responsives Layout), PDF (29 Seiten, auf dem Handy unlesbar).

### Inhalt der Kalender-Anleitung (bereits extrahiert, Quelle für den Pilottext)

Die Schule hat einen öffentlichen Kalender (Gremiensitzungen, Kuchenbasare, Veranstaltungen, Studientage).
Einbindung über die öffentliche Kalender-URL; nur Schulpersonal kann Termine anlegen, Eltern wenden sich an die Klassenleitung.

- **Apple Kalender:** App öffnen → „Kalender" (unten) → „Hinzufügen" → „Kalenderabonnement hinzufügen" → URL einfügen → „Abonnieren"
- **Google Kalender (Web):** `calendar.google.com` → „+" neben „Weitere Kalender" → „Per URL" → URL einfügen → fertig
- **Google Kalender (App):** Kalender in der App sichtbar schalten
- Abschluss: sichtbare Termine als Beispiel-Screenshot

Die Kalender-URL ist öffentlich, aber sie gehört **einmal** in eine zentrale Datei (z. B. `src/data/kalender.ts`), nicht 20× in den Text.

---

## 2. Entscheidungen (bereits getroffen, nicht neu diskutieren)

| Thema | Entscheidung |
|---|---|
| Hosting | GitHub Pages, Org **`iris-hermes`**, Repo **`gev-anleitungen`** (public; Pages im Free-Org-Plan nur aus public Repos) |
| Framework | **Astro + Starlight** |
| Struktur | **Ein Repo, zwei Bereiche**: `content/kalender/` (schlanke eigene Astro-Seiten, *kein* Starlight) und `content/iserv/` (Starlight) |
| Bilder | Statische Screenshots mit **klickbaren Hotspots** + Lightbox-Zoom. **Keine GIFs, keine Videos.** |
| Screenshot-Theme | **Nur Hell-Modus.** Dateikonvention trotzdem `name.light.webp` / `name.dark.webp`, Build nimmt `dark` falls vorhanden, sonst `light` |
| Geräte-Auswahl | Kein Layout-Schalter: **Geräte-Selector** (iPhone / Android / Rechner) mit Auto-Detect, `localStorage`, Deep-Link `?platform=ios` |
| Pflege | Markdown im Repo, Änderungen über `github.dev` im Browser, Review per Pull Request |
| Suche | Pagefind (clientseitig) – kein Server, kein Tracking |
| Tracking | **Keine Analytics, keine Cookies** |

### Einstiegspunkte / Verteilung

Getrennte Verteilung, aber **kein** zweites Repo:

```
…/kalender/    → Eltern (QR auf Elternbrief, Schulwebsite)
…/iserv/       → EVs (Aufnahmebrief, EV-Liste)
```

Zusätzliche Subdomains (`kalender.…`, `iserv.…`) später als 301-Redirect auf die Pfade.

---

## 3. Scope dieser Session – Definition of Done

**Nur der Kalender-Pilot.** Die IServ-Anleitung wird hier nicht migriert, höchstens die Struktur dafür vorbereitet.

Fertig ist der Pilot, wenn:

1. `pnpm build` (oder `npm run build`) fehlerfrei durchläuft und `dist/` erzeugt.
2. Diese Seiten existieren und funktionieren:
   - `/kalender/` – Übersicht, was der Kalender ist, Copy-Button für die URL
   - `/kalender/iphone/` – Apple Kalender, Schritte mit Hotspots
   - `/kalender/android/` – Google Kalender (Web + App), Schritte mit Hotspots
   - `/kalender/rechner/` – dieselbe Strecke am Desktop
3. Der Geräte-Selector funktioniert: Auto-Erkennung beim ersten Besuch, manuelle Wahl wird in `localStorage` gemerkt, `?platform=ios|android|desktop` setzt sie per Deep-Link.
4. Die 5 vorhandenen Kalender-Screenshots sind aufbereitet: `-strip`, WebP/AVIF, `srcset`, je ein Hotspot, Alt-Text, Lightbox.
5. Dark Mode, Light Mode und Druck funktionieren über CSS; Screenshots stehen in einer neutralen „Gerätekarte", nie direkt auf dem Seitenhintergrund.
6. Barrierefreiheit: Tastaturbedienung, sichtbarer Fokus, Kontrast, `prefers-reduced-motion`.
7. `Impressum` und `Datenschutzerklärung` existieren als Platzhalter-Seiten (Inhalte liefert die GEV).
8. `BRIEFING.md` bleibt erhalten; kurze `README.md` mit Build-/Deploy-Anleitung.

**Nicht Teil dieser Session:** Deploy, Push, Domain, QR-Codes, IServ-Migration. Nichts davon ohne ausdrückliche Freigabe.

---

## 4. Regeln

- **Nichts pushen, nichts deployen, keinen Remote anlegen** ohne ausdrückliche Freigabe.
- Öffentlichkeitstauglich: keine echten Namen, E-Mail-Adressen, Klassen oder Konten in Text und Bildern. Fiktiv: `Max Mustermann`, `Eltern-5A`, `eltern-5a.csv`, `meineEmail@web.de`.
- Rohmaterial (ODT, PDF, HTML-Export, `Bilder/`) bleibt in Nextcloud. Ins Repo kommen nur aufbereitete, umbenannte Bildderivate.
- Bilder hart begrenzen: max. ~200 KB pro WebP/AVIF-Derivat, `magick -strip`.
- Sprache: Deutsch, konsequent **Sie**-Form (die alten Dokumente mischen Sie/du).
- Keine internen IServ-Zugangsdaten, keine echten Screenshots aus produktiven Konten.
- Zuerst einen kurzen Plan zeigen, dann bauen.

### Bekannte Fallstricke (aus der Voranalyse)

- Mehrere Quelldateien sind **JPEG-Daten mit `.png`-Endung** (`IServ Weiterleitung – 3.png`, `IServ Wolke Ordner – 1.png`, `IServ Browser Startseite.png`) – beim Aufbereiten nicht weiter verlustbehaftet nach JPEG wandeln.
- Ein Screenshot (`IServ Wolke Ordner – 1.png`) enthält englischen IServ-UI-Text im Hintergrund (IServ-Bug). Eigentümer hat entschieden: bleibt so.
- Screenshots sind ausschließlich Dark Mode und tragen handgezeichnete rote Wachsmalkreise → im Pilot durch konsistente Hotspots/Badges ersetzen, das ist der Kern der „klarer darstellen"-Anforderung.
- Der Ordner `~/Documents/llm_projects/Schule-Anleitungen/` ist **nicht** cloud-synchronisiert – bewusst so gewählt.

---

## 5. Offene Punkte (nicht blockierend für den Pilot)

1. **Domain** noch nicht entschieden. Bis dahin gilt `site: https://iris-hermes.github.io`, `base: /gev-anleitungen/`. Beides über eine zentrale Konfiguration/Env führen, damit ein Wechsel auf eine eigene Domain später nur eine Zeile ist. QR-Codes erst nach Domain-Entscheidung drucken.
2. `gh auth refresh -s workflow` ist nötig, **bevor** `.github/workflows/` gepusht wird (aktuell fehlt der `workflow`-Scope).
3. Custom Domain nur e i n e pro Repo; eine Subdomain wie `anleitungen.…` per CNAME auf `iris-hermes.github.io`. Zertifikat stellt GitHub per Let's Encrypt automatisch aus, kein Token, kein DNS-TXT für das Zertifikat.
4. Impressum-Inhalte (GEV-Vorstand, Kontakt) und Datenschutzhinweis (GitHub als Hoster, US-Anbieter, keine PII im Content) muss die GEV liefern und freigeben.

---

## 6. Übergabe-Regeln

- Wenn die Domain oder der Repo-Remote gebraucht werden: nachfragen, nicht annehmen.
- Bei Unklarheit über Inhalt oder Zielgruppe: fragen, nicht improvisieren.
