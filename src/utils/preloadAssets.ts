const APP_IMAGE_ASSETS: readonly string[] = [
  '/assets/ebirr-splash-icon.png',
  '/assets/ebirr-login-logo.png',
  '/assets/home-grid-clean.png',
  '/assets/pay-fab.png',
  '/assets/email-my-activity-clean.png',
  '/assets/aistudio/Screenshot_20261224-231736_Ebirr_b4e97450.png',
  '/assets/aistudio/Screenshot_20261224-165851_Ebirr_5ad2708b.png',
  '/assets/aistudio/Screenshot_20261224-170420_Ebirr_9058cf5b.png',
  '/assets/aistudio/Screenshot_20261224-170846_Ebirr_894dfe73.png',
  '/assets/aistudio/Screenshot_20261224-170856_Ebirr_135d537a.png',
  '/assets/aistudio/Screenshot_20261224-170849_Ebirr_8ae966d4.png',
  '/assets/aistudio/image_ab394a7d.png',
  '/assets/aistudio/image_0493d421.png',
  '/assets/aistudio/Screenshot_20261224-171736_Ebirr_862c607f.png',
  '/assets/aistudio/Screenshot_20261224-171739_Ebirr_83fd019c.png',
  '/assets/aistudio/Screenshot_20261224-171748_Ebirr_ab731113.png',
  '/assets/aistudio/Screenshot_20261224-171809_Ebirr_e1fad152.png',
  '/assets/aistudio/Screenshot_20261224-173341_Ebirr_f8abbf13.png',
  '/assets/aistudio/image_069d19bb.png',
];

let preloaded = false;

/**
 * Warms up and decodes every app PNG asset into the browser image cache so
 * page transitions are instant with zero blank-frame flicker.
 */
export function preloadAllAppAssets(): void {
  if (preloaded || typeof window === 'undefined') return;
  preloaded = true;

  for (const src of APP_IMAGE_ASSETS) {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    if (typeof img.decode === 'function') {
      img.decode().catch(() => {
        // Ignore individual decode errors
      });
    }
  }
}
