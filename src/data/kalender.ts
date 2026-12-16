/** Zentrale Konfiguration des Kalender-Piloten. */

/** Öffentliche Kalender-URL der Schule (Quelle: Kalender-Anleitung der GEV). */
export const calendarUrl =
  'https://anna-seghers-schule.de/iserv/public/calendar?key=e22bcd52188da0e578402a563be03d8c';

/** Absolut-URL für die Anzeige, ohne doppelte Slashes. */
export const calendarUrlDisplay = calendarUrl;

export const calendarTitle = 'Schulkalender';

export type Platform = 'ios' | 'android' | 'desktop';

export const platformLabels: Record<Platform, string> = {
  ios: 'iPhone / iPad',
  android: 'Android',
  desktop: 'Rechner',
};
