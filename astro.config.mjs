import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Domain und Basis-Pfad sind über Umgebungsvariablen zentral konfigurierbar.
// Für GitHub Pages (Org iris-hermes, Repo asgs-gev) sind das die Defaults.
const site = process.env.SITE_URL ?? 'https://iris-hermes.github.io';
const base = process.env.BASE_PATH ?? '/asgs-gev/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
  integrations: [
    starlight({
      title: 'GEV-Anleitungen',
      description: 'Anleitungen der Gesamtelternvertretung',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Deutsch', lang: 'de' },
      },
      sidebar: [
        {
          label: 'Kalender für Eltern',
          items: [
            { label: 'Überblick', link: '/kalender/' },
            { label: 'iPhone / iPad', link: '/kalender/iphone/' },
            { label: 'Android', link: '/kalender/android/' },
            { label: 'Rechner', link: '/kalender/rechner/' },
          ],
        },
        {
          label: 'IServ für Elternvertretungen',
          items: [{ label: 'IServ (in Vorbereitung)', link: '/iserv/' }],
        },
      ],
    }),
  ],
});
