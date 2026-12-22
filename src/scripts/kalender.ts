/* Interaktionen für die Kalender-Anleitung: Theme, Geräte-Selector, Copy-Button, Lightbox. */

function setupTheme(): void {
  const toggle = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!toggle) return;
  const label = toggle.querySelector<HTMLElement>('[data-theme-label]');
  const icon = toggle.querySelector<HTMLElement>('.theme-toggle-icon');

  const sync = () => {
    const dark = document.documentElement.dataset.theme === 'dark';
    toggle.setAttribute('aria-pressed', String(dark));
    toggle.setAttribute('aria-label', dark ? 'Zum hellen Farbschema wechseln' : 'Zum dunklen Farbschema wechseln');
    if (label) label.textContent = dark ? 'Hell' : 'Dunkel';
    if (icon) icon.textContent = dark ? '☀' : '☾';
  };

  sync();
  toggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('gev-theme', next);
    } catch {
      /* Speichern nicht möglich (z. B. Privatmodus) – Wechsel gilt nur für diese Seite. */
    }
    sync();
  });
}

function setupPlatformSelector(): void {
  const active = document.documentElement.dataset.platform;
  const page = document.documentElement.dataset.pagePlatform;
  const options = document.querySelectorAll<HTMLAnchorElement>('.platform-selector a[data-platform]');

  options.forEach((link) => {
    const isPage = Boolean(page) && link.dataset.platform === page;
    if (isPage) link.setAttribute('aria-current', 'page');

    const isDetected = link.dataset.platform === active;
    link.classList.toggle('is-detected', isDetected);
    const badge = link.querySelector<HTMLElement>('.detected-badge');
    if (badge) badge.hidden = !isDetected;
  });
}

function setupCopyButtons(): void {
  document.querySelectorAll<HTMLElement>('[data-copy-url]').forEach((box) => {
    const button = box.querySelector<HTMLButtonElement>('[data-copy-action]');
    const status = box.querySelector<HTMLElement>('[data-copy-status]');
    const url = box.dataset.copyUrl;
    if (!button || !url) return;

    let timer: number | undefined;

    const announce = (message: string, isError = false) => {
      if (!status) return;
      status.textContent = message;
      status.classList.toggle('is-error', isError);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        status.textContent = '';
        status.classList.remove('is-error');
      }, 5000);
    };

    const fallbackCopy = (): boolean => {
      const field = document.createElement('textarea');
      field.value = url;
      field.setAttribute('readonly', '');
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        ok = false;
      }
      field.remove();
      return ok;
    };

    button.addEventListener('click', async () => {
      let ok = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(url);
          ok = true;
        }
      } catch {
        ok = false;
      }
      if (!ok) ok = fallbackCopy();

      if (ok) {
        announce('Kalender-URL kopiert.');
        const original = button.textContent;
        button.textContent = 'Kopiert ✓';
        window.setTimeout(() => {
          button.textContent = original;
        }, 2500);
      } else {
        announce('Kopieren nicht möglich. Die URL kann markiert und von Hand kopiert werden.', true);
      }
    });
  });
}

function setupLightbox(): void {
  interface LightboxHotspot {
    x: number;
    y: number;
    w: number;
    h: number;
    label: string;
    number: number;
  }

  const dialog = document.querySelector<HTMLDialogElement>('#lightbox');
  if (!dialog) return;
  const img = dialog.querySelector<HTMLImageElement>('[data-lightbox-img]');
  const hotspotContainer = dialog.querySelector<HTMLElement>('[data-lightbox-hotspots]');
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]');
  const closeBtn = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  if (!img || !hotspotContainer || !caption) return;

  let lastTrigger: HTMLElement | null = null;

  const open = (trigger: HTMLElement) => {
    lastTrigger = trigger;
    const data = trigger.dataset;
    img.src = data.full ?? '';
    img.alt = data.alt ?? '';

    let hotspots: LightboxHotspot[] = [];
    try {
      const parsed: unknown = JSON.parse(data.hotspots ?? '[]');
      if (Array.isArray(parsed)) hotspots = parsed as LightboxHotspot[];
    } catch {
      hotspots = [];
    }

    hotspotContainer.replaceChildren();
    for (const spot of hotspots) {
      const element = document.createElement('div');
      element.className = `hotspot hotspot-static${spot.w < 8 || spot.h < 5 ? ' hotspot-compact' : ''}${spot.y < 4 ? ' hotspot-edge-top' : ''}`;
      element.style.setProperty('--hx', `${spot.x}%`);
      element.style.setProperty('--hy', `${spot.y}%`);
      element.style.setProperty('--hw', `${spot.w}%`);
      element.style.setProperty('--hh', `${spot.h}%`);
      const badge = document.createElement('span');
      badge.className = 'hotspot-badge';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = String(spot.number);
      element.appendChild(badge);
      hotspotContainer.appendChild(element);
    }

    const parts: string[] = [];
    if (data.caption) parts.push(data.caption);
    if (hotspots.length > 0) {
      parts.push(`Markierungen: ${hotspots.map((spot) => `${spot.number} ${spot.label}`).join('; ')}`);
    }
    caption.textContent = parts.join(' ');
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    closeBtn?.focus();
  };

  const close = () => {
    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  };

  document.addEventListener('click', (event) => {
    const target = event.target as HTMLElement | null;
    const trigger = target?.closest<HTMLElement>('[data-lightbox-trigger]');
    if (trigger) {
      open(trigger);
      return;
    }
    if (target === dialog) close();
  });

  closeBtn?.addEventListener('click', close);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  dialog.addEventListener('close', () => {
    // Bei sehr schnellem Schließen und erneutem Öffnen darf das verspätete
    // close-Event die neue Ansicht nicht leeren oder den Fokus stehlen.
    if (dialog.open) return;
    img.removeAttribute('src');
    hotspotContainer.replaceChildren();
    lastTrigger?.focus();
    lastTrigger = null;
  });

  // Fallback für Browser ohne <dialog>-Unterstützung: Escape schließt ebenfalls.
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') close();
  });
}

setupTheme();
setupPlatformSelector();
setupCopyButtons();
setupLightbox();
