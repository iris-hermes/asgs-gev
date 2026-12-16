export interface Hotspot {
  /** Position und Größe in Prozent der Bildfläche. */
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

export interface ScreenshotMeta {
  /** Ursprüngliche Bildmaße (Seitenverhältnis). */
  width: number;
  height: number;
  alt: string;
  caption: string;
  hotspot: Hotspot;
}

/** Die fünf Kalender-Screenshots des Piloten, jeweils mit einem Hotspot. */
export const screenshots = {
  'google-web-add': {
    width: 1118,
    height: 1248,
    alt: 'Screenshot: Google Kalender im Browser. In der Seitenleiste unter „Meine Kalender“ zeigt ein Pfeil auf das Pluszeichen neben „Weitere Kalender“.',
    caption: 'Google Kalender im Browser: „Weitere Kalender“ aufklappen und auf das Pluszeichen klicken.',
    hotspot: {
      x: 27.5,
      y: 86.5,
      w: 11,
      h: 9.5,
      label: 'Pluszeichen neben „Weitere Kalender“',
    },
  },
  'google-web-url': {
    width: 1666,
    height: 964,
    alt: 'Screenshot: Google Kalender im Browser, Einstellungsdialog „Per URL“ mit dem Feld für die Kalender-URL und der Schaltfläche „Kalender hinzufügen“.',
    caption: 'Google Kalender im Browser: Unter „Per URL“ die Kopie der Kalender-URL einfügen und „Kalender hinzufügen“ wählen.',
    hotspot: {
      x: 46.5,
      y: 63,
      w: 25,
      h: 13.5,
      label: 'Schaltfläche „Kalender hinzufügen“',
    },
  },
  'google-web-result': {
    width: 2170,
    height: 1980,
    alt: 'Screenshot: Monatsansicht des Google Kalenders mit mehreren blauen Terminen der Schule, unter anderem „Werkstatt-Tage Jg. 8“.',
    caption: 'Danach erscheinen die Schultermine in der Monatsansicht – hier als Beispiel der März.',
    hotspot: {
      x: 0.5,
      y: 41.5,
      w: 59.5,
      h: 4.5,
      label: 'Eingebundene Schultermine',
    },
  },
  'apple-result': {
    width: 1080,
    height: 1178,
    alt: 'Screenshot: Kalender-App auf dem iPhone in der Monatsansicht mit farbigen Terminbalken. Oben links ist das Menüsymbol für die Kalenderliste hervorgehoben.',
    caption: 'iPhone: Die Termine erscheinen in der Monatsansicht. Über das Menü oben links öffnen Sie die Kalenderliste.',
    hotspot: {
      x: 2,
      y: 1,
      w: 22,
      h: 16,
      label: 'Menü für die Kalenderliste',
    },
  },
  'google-app-sync': {
    width: 922,
    height: 2048,
    alt: 'Screenshot: Google Kalender App auf Android mit der Liste der Kalender. Ein Eintrag zeigt die eingefügte Kalender-URL, am unteren Rand ist „Jetzt synchronisieren“ hervorgehoben.',
    caption: 'Google Kalender App auf Android: Nach dem Aktivieren des Kalenders einmal „Jetzt synchronisieren“ antippen.',
    hotspot: {
      x: 1,
      y: 76,
      w: 84,
      h: 8,
      label: '„Jetzt synchronisieren“',
    },
  },
} as const satisfies Record<string, ScreenshotMeta>;

export type ScreenshotName = keyof typeof screenshots;
