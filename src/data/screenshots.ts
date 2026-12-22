export interface HotspotArea {
  /** Position und Größe in Prozent der jeweiligen Bildfläche. */
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Hotspot {
  label: string;
  light: HotspotArea;
  dark?: HotspotArea;
}

export interface ScreenshotVariant {
  width: number;
  height: number;
}

export interface ScreenshotMeta {
  alt: string;
  caption: string;
  light: ScreenshotVariant;
  dark?: ScreenshotVariant;
  hotspots: Hotspot[];
}

/**
 * Screenshot-Metadaten. Light und Dark können wegen unterschiedlicher
 * Bildzuschnitte eigene Maße und Hotspot-Koordinaten haben.
 */
export const screenshots = {
  'google-web-add': {
    alt: 'Screenshot: Google Kalender im Browser. In der Seitenleiste steht unter „Weitere Kalender“ ein Pluszeichen neben dem bereits sichtbaren Schulkalender.',
    caption: 'Google Kalender im Browser: Unter „Weitere Kalender“ auf das Pluszeichen klicken.',
    light: { width: 718, height: 694 },
    dark: { width: 707, height: 701 },
    hotspots: [
      {
        label: 'Pluszeichen neben „Weitere Kalender“',
        light: { x: 23.4, y: 89.91, w: 4.46, h: 5.19 },
        dark: { x: 23.76, y: 89.02, w: 4.81, h: 5.14 },
      },
    ],
  },
  'google-web-url': {
    alt: 'Screenshot: Google Kalender im Browser mit dem Dialog „Per URL“. Das Feld für die Kalender-URL und die Schaltfläche „Kalender hinzufügen“ sind zu sehen.',
    caption: 'Google Kalender im Browser: Kalender-URL unter „Per URL“ einfügen und danach „Kalender hinzufügen“ auswählen.',
    light: { width: 815, height: 428 },
    dark: { width: 824, height: 435 },
    hotspots: [
      {
        label: 'Feld „URL des Kalenders“',
        light: { x: 48.59, y: 25.47, w: 44.17, h: 14.02 },
        dark: { x: 48.3, y: 26.67, w: 43.69, h: 13.79 },
      },
      {
        label: 'Schaltfläche „Kalender hinzufügen“',
        light: { x: 48.34, y: 60.05, w: 24.42, h: 12.85 },
        dark: { x: 48.06, y: 60.46, w: 23.67, h: 12.18 },
      },
    ],
  },
  'google-web-result': {
    alt: 'Screenshot: Monatsansicht des Google Kalenders im Dezember mit mehreren blauen Termineinträgen.',
    caption: 'Danach erscheinen die Schultermine in der Monatsansicht – hier als Beispiel der Dezember.',
    light: { width: 838, height: 727 },
    dark: { width: 836, height: 732 },
    hotspots: [
      {
        label: 'Termin am 14. Dezember',
        light: { x: 4.06, y: 66.44, w: 17.42, h: 3.58 },
        dark: { x: 3.59, y: 65.44, w: 17.22, h: 3.83 },
      },
      {
        label: 'Schultermine ab dem 16. Dezember',
        light: { x: 38.42, y: 66.44, w: 51.31, h: 6.74 },
        dark: { x: 38.04, y: 65.44, w: 51.2, h: 7.38 },
      },
      {
        label: 'Termine am 21. und 22. Dezember',
        light: { x: 4.06, y: 92.16, w: 34.61, h: 6.33 },
        dark: { x: 3.59, y: 92.08, w: 34.45, h: 6.42 },
      },
    ],
  },
  'apple-calendar': {
    alt: 'Screenshot: Tagesansicht der Apple Kalender-App auf dem iPhone. Unten in der Leiste ist das Kalender-Symbol zu sehen.',
    caption: 'iPhone: Unten in der Leiste das Kalender-Symbol antippen, um die Kalenderliste zu öffnen.',
    light: { width: 1206, height: 2622 },
    dark: { width: 1206, height: 2622 },
    hotspots: [
      {
        label: 'Kalender-Symbol in der unteren Leiste',
        light: { x: 29.02, y: 90.39, w: 12.44, h: 6.48 },
        dark: { x: 29.02, y: 90.39, w: 12.44, h: 6.48 },
      },
    ],
  },
  'apple-add': {
    alt: 'Screenshot: Unterer Bereich der Kalenderliste auf dem iPhone mit der Schaltfläche „Hinzufügen“.',
    caption: 'In der Kalenderliste nach unten scrollen und „Hinzufügen“ antippen.',
    light: { width: 1206, height: 1397 },
    dark: { width: 1206, height: 1435 },
    hotspots: [
      {
        label: 'Schaltfläche „Hinzufügen“',
        light: { x: 3.73, y: 78.74, w: 92.45, h: 10.38 },
        dark: { x: 3.73, y: 78.75, w: 92.45, h: 10.45 },
      },
    ],
  },
  'apple-subscription': {
    alt: 'Screenshot: Auswahlmenü in der Apple Kalender-App mit dem Eintrag „Kalenderabonnement hinzufügen“.',
    caption: 'Im Menü „Kalenderabonnement hinzufügen“ antippen.',
    light: { width: 1206, height: 1436 },
    dark: { width: 1206, height: 1433 },
    hotspots: [
      {
        label: 'Eintrag „Kalenderabonnement hinzufügen“',
        light: { x: 9.12, y: 45.26, w: 62.19, h: 12.53 },
        dark: { x: 9.12, y: 45.36, w: 62.19, h: 12.56 },
      },
    ],
  },
  'apple-url': {
    alt: 'Screenshot: Dialog „Kalenderabonnement hinzufügen“ auf dem iPhone mit dem Feld „Abo-URL“ und der Schaltfläche „Suchen“.',
    caption: 'Kalender-URL in das Feld „Abo-URL“ einfügen und anschließend „Suchen“ antippen.',
    light: { width: 1206, height: 1181 },
    dark: { width: 1206, height: 1132 },
    hotspots: [
      {
        label: 'Feld „Abo-URL“',
        light: { x: 3.73, y: 57.58, w: 92.45, h: 14.39 },
        dark: { x: 3.73, y: 59.63, w: 92.45, h: 15.02 },
      },
      {
        label: 'Schaltfläche „Suchen“',
        light: { x: 3.73, y: 80.44, w: 92.45, h: 12.7 },
        dark: { x: 3.73, y: 83.04, w: 92.45, h: 13.25 },
      },
    ],
  },
  'apple-title': {
    alt: 'Screenshot: Dialog für das Kalenderabonnement auf dem iPhone mit dem Feld „Titel“ und dem roten Bestätigungssymbol oben rechts.',
    caption: 'Als Titel den Schulnamen eingeben und danach oben rechts das rote Bestätigungssymbol antippen.',
    light: { width: 1206, height: 2406 },
    dark: { width: 1206, height: 2406 },
    hotspots: [
      {
        label: 'Feld „Titel“',
        light: { x: 3.73, y: 42.39, w: 92.45, h: 6.65 },
        dark: { x: 3.73, y: 42.39, w: 92.45, h: 6.65 },
      },
      {
        label: 'Rotes Bestätigungssymbol oben rechts',
        light: { x: 84.58, y: 1.25, w: 11.61, h: 5.82 },
        dark: { x: 84.58, y: 1.25, w: 11.61, h: 5.82 },
      },
    ],
  },
  'google-app-sync': {
    alt: 'Screenshot: Google Kalender App auf Android mit der Liste der Kalender. Ein Eintrag zeigt die eingefügte Kalender-URL, am unteren Rand ist „Jetzt synchronisieren“ hervorgehoben.',
    caption: 'Google Kalender App auf Android: Nach dem Aktivieren des Kalenders einmal „Jetzt synchronisieren“ antippen.',
    light: { width: 922, height: 2048 },
    hotspots: [
      {
        label: '„Jetzt synchronisieren“',
        light: { x: 1, y: 76, w: 84, h: 8 },
      },
    ],
  },
} as const satisfies Record<string, ScreenshotMeta>;

export type ScreenshotName = keyof typeof screenshots;
